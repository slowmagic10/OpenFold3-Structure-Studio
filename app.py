#!/usr/bin/env python3
"""OpenFold 3 Demo - local UI and a small same-origin proxy.

The proxy deliberately uses urllib instead of requests so the demo has no
runtime dependency beyond Python 3. It disables proxy inheritance by default
and can skip TLS verification for an internal, self-signed endpoint.
"""

from __future__ import annotations

import json
import math
import os
import re
import ssl
import time
import uuid
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import HTTPSHandler, HTTPBasicAuthHandler, ProxyHandler, Request, build_opener


ROOT = Path(__file__).resolve().parent
STATIC_DIR = ROOT / "static"
DEFAULT_OPENFOLD_URL = (
    "https://openfold-runai-test.runai-inference.runai.cm.cluster"
    "/biology/openfold/openfold3/predict"
)
OPENFOLD_URL = os.environ.get("OPENFOLD_URL", DEFAULT_OPENFOLD_URL)
HOST = os.environ.get("DEMO_HOST", "127.0.0.1")
PORT = int(os.environ.get("DEMO_PORT", "8080"))
TIMEOUT = int(os.environ.get("OPENFOLD_TIMEOUT", "300"))
VERIFY_TLS = os.environ.get("OPENFOLD_VERIFY_TLS", "0").lower() not in {
    "0", "false", "no", "off"
}
MOCK_MODE = os.environ.get("OPENFOLD_MOCK", "0").lower() in {"1", "true", "yes", "on"}


def json_bytes(value: object) -> bytes:
    return json.dumps(value, ensure_ascii=False, indent=2).encode("utf-8")


def error_payload(message: str, *, detail: str | None = None) -> dict:
    payload = {"error": message}
    if detail:
        payload["detail"] = detail
    return payload


def validate_payload(payload: object) -> list[str]:
    errors: list[str] = []
    if not isinstance(payload, dict):
        return ["请求体必须是 JSON 对象"]
    inputs = payload.get("inputs")
    if not isinstance(inputs, list) or len(inputs) != 1:
        errors.append("inputs 必须是恰好包含一个元素的数组")
        return errors
    item = inputs[0]
    if not isinstance(item, dict):
        return ["inputs[0] 必须是对象"]
    molecules = item.get("molecules")
    if not isinstance(molecules, list) or not molecules:
        errors.append("molecules 至少需要一个分子")
        return errors
    samples = item.get("diffusion_samples", 1)
    if not isinstance(samples, int) or not 1 <= samples <= 5:
        errors.append("diffusion_samples 必须是 1 到 5 的整数")
    output_format = item.get("output_format", "cif")
    if output_format not in {"pdb", "cif"}:
        errors.append("output_format 只能是 pdb 或 cif")

    protein_or_rna = {"protein", "rna"}
    for index, molecule in enumerate(molecules):
        if not isinstance(molecule, dict):
            errors.append(f"molecules[{index}] 必须是对象")
            continue
        kind = molecule.get("type")
        if kind not in {"protein", "dna", "rna", "ligand"}:
            errors.append(f"molecules[{index}] 的 type 无效")
            continue
        if kind in {"protein", "dna", "rna"}:
            sequence = molecule.get("sequence", "")
            if not isinstance(sequence, str) or not 1 <= len(sequence) <= 4096:
                errors.append(f"molecules[{index}] 的 sequence 长度必须为 1-4096")
            if kind == "protein" and sequence and not re.fullmatch(r"[A-Za-z]+", sequence):
                errors.append(f"molecules[{index}] 的蛋白序列包含非法字符")
            if kind == "dna" and sequence and not re.fullmatch(r"[ATCGatcg]+", sequence):
                errors.append(f"molecules[{index}] 的 DNA 序列只能包含 A/T/C/G")
            if kind == "rna" and sequence and not re.fullmatch(r"[AUCGaucg]+", sequence):
                errors.append(f"molecules[{index}] 的 RNA 序列只能包含 A/U/C/G")
            if kind in protein_or_rna and not molecule.get("msa") and not molecule.get("paired_msa"):
                errors.append(f"molecules[{index}] 需要 msa 或 paired_msa")
        if kind == "ligand":
            has_smiles = bool(molecule.get("smiles"))
            has_ccd = bool(molecule.get("ccd_codes"))
            if has_smiles == has_ccd:
                errors.append(f"molecules[{index}] 必须提供 smiles 或 ccd_codes（二选一）")
    return errors


def mock_structure(sequence: str, fmt: str = "pdb") -> str:
    """Return a tiny deterministic CA-only PDB for UI validation."""
    amino = "ACDEFGHIKLMNPQRSTVWY"
    lines = []
    atoms = []
    for i, residue in enumerate(sequence[:120], start=1):
        # A loose helix-like path is enough for a visual smoke test.
        angle = i * 0.72
        x = 18.0 * math.cos(angle)
        y = 18.0 * math.sin(angle)
        z = i * 3.4
        resname = {"A": "ALA", "C": "CYS", "D": "ASP", "E": "GLU", "F": "PHE",
                   "G": "GLY", "H": "HIS", "I": "ILE", "K": "LYS", "L": "LEU",
                   "M": "MET", "N": "ASN", "P": "PRO", "Q": "GLN", "R": "ARG",
                   "S": "SER", "T": "THR", "V": "VAL", "W": "TRP", "Y": "TYR"}.get(residue.upper(), "GLY")
        atoms.append((i, resname, x, y, z))
        lines.append(f"ATOM  {i:5d}  CA  {resname:>3} A{i:4d}    {x:8.3f}{y:8.3f}{z:8.3f}  1.00 72.00           C")
    if fmt == "cif":
        cif = [
            "data_openfold_demo", "#", "loop_",
            "_atom_site.group_PDB", "_atom_site.id", "_atom_site.type_symbol",
            "_atom_site.label_atom_id", "_atom_site.label_comp_id", "_atom_site.label_asym_id",
            "_atom_site.label_seq_id", "_atom_site.Cartn_x", "_atom_site.Cartn_y",
            "_atom_site.Cartn_z", "_atom_site.occupancy", "_atom_site.B_iso_or_equiv",
        ]
        cif.extend(f"ATOM {atom_id} C CA {resname} A {atom_id} {x:.3f} {y:.3f} {z:.3f} 1.00 72.00" for atom_id, resname, x, y, z in atoms)
        return "\n".join(cif) + "\n#\n"
    lines.append("END")
    return "\n".join(lines) + "\n"


def mock_response(payload: dict) -> dict:
    item = payload["inputs"][0]
    first_sequence = next(
        (m.get("sequence", "") for m in item["molecules"] if m.get("type") in {"protein", "rna"}),
        "MKT",
    )
    fmt = item.get("output_format", "pdb")
    structure = mock_structure(first_sequence, fmt)
    return {
        "request_id": payload.get("request_id", "mock-" + uuid.uuid4().hex[:10]),
        "outputs": [{
            "input_id": item.get("input_id", "input_id_0"),
            "structures_with_scores": [{
                "structure": structure,
                "format": fmt,
                "confidence_score": 0.83,
                "complex_plddt_score": 72.4,
                "complex_pde_score": 8.9,
                "ptm_score": 0.78,
                "iptm_score": 0.71,
            }],
            "runtime_metrics": {"queue_time_ms": 112, "prediction_time_ms": 1840, "total_time_ms": 1952},
        }],
        "_demo": {"mock": True, "message": "OPENFOLD_MOCK=1，仅用于界面联调"},
    }


def call_openfold(payload: dict) -> tuple[int, dict]:
    if MOCK_MODE:
        time.sleep(0.35)
        return HTTPStatus.OK, mock_response(payload)

    request = Request(
        OPENFOLD_URL,
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        headers={"Content-Type": "application/json", "Accept": "application/json"},
        method="POST",
    )
    context = ssl.create_default_context() if VERIFY_TLS else ssl._create_unverified_context()
    # Empty proxy mapping is the urllib equivalent of requests.Session().trust_env = False.
    opener = build_opener(ProxyHandler({}), HTTPSHandler(context=context), HTTPBasicAuthHandler())
    try:
        with opener.open(request, timeout=TIMEOUT) as response:
            raw = response.read().decode("utf-8", errors="replace")
            try:
                return response.status, json.loads(raw)
            except json.JSONDecodeError:
                return response.status, {"raw": raw}
    except HTTPError as exc:
        raw = exc.read().decode("utf-8", errors="replace")
        try:
            parsed = json.loads(raw)
        except json.JSONDecodeError:
            parsed = error_payload("上游返回了非 JSON 错误", detail=raw[:4000])
        return exc.code, parsed
    except URLError as exc:
        return HTTPStatus.BAD_GATEWAY, error_payload("无法连接 OpenFold 服务", detail=str(exc.reason))
    except TimeoutError:
        return HTTPStatus.GATEWAY_TIMEOUT, error_payload("OpenFold 请求超时", detail=f"timeout={TIMEOUT}s")
    except Exception as exc:  # noqa: BLE001 - demo proxy should surface upstream failures.
        return HTTPStatus.BAD_GATEWAY, error_payload("代理请求失败", detail=str(exc))


class DemoHandler(SimpleHTTPRequestHandler):
    server_version = "OpenFoldDemo/0.1"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(STATIC_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()

    def _send_json(self, status: int, value: object):
        data = json_bytes(value)
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self):  # noqa: N802
        self.send_response(HTTPStatus.NO_CONTENT)
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.end_headers()

    def do_GET(self):  # noqa: N802
        if self.path == "/api/health":
            self._send_json(HTTPStatus.OK, {
                "ok": True,
                "mock": MOCK_MODE,
                "endpoint": OPENFOLD_URL,
                "verify_tls": VERIFY_TLS,
                "timeout_seconds": TIMEOUT,
            })
            return
        super().do_GET()

    def do_POST(self):  # noqa: N802
        if self.path != "/api/predict":
            self._send_json(HTTPStatus.NOT_FOUND, error_payload("未知接口"))
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length > 12_000_000:
                self._send_json(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, error_payload("请求体过大"))
                return
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
        except (ValueError, UnicodeDecodeError, json.JSONDecodeError) as exc:
            self._send_json(HTTPStatus.BAD_REQUEST, error_payload("请求体不是合法 JSON", detail=str(exc)))
            return

        errors = validate_payload(payload)
        if errors:
            self._send_json(HTTPStatus.UNPROCESSABLE_ENTITY, {"error": "请求校验失败", "details": errors})
            return
        status, response = call_openfold(payload)
        self._send_json(status, response)


def main():
    STATIC_DIR.mkdir(exist_ok=True)
    server = ThreadingHTTPServer((HOST, PORT), DemoHandler)
    print(f"OpenFold 3 Demo: http://{HOST}:{PORT}")
    print(f"Upstream: {OPENFOLD_URL}")
    print(f"Mock: {MOCK_MODE} | TLS verify: {VERIFY_TLS} | timeout: {TIMEOUT}s")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping demo server")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
