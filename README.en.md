# OpenFold 3 Structure Studio

> A local demonstration workspace for configuring OpenFold 3 inputs, sending predictions through a same-origin Python proxy, and inspecting structures, confidence scores, and runtime metrics.

[中文主文档](README.md)

## Overview

This lightweight demo for a locally deployed OpenFold 3 service provides:

- Input builders for proteins, DNA, RNA, and ligands.
- A Python standard-library same-origin proxy at `/api/predict`.
- MSA/A3M editing, paired MSA input, optional CIF template upload, and PDB/CIF output selection.
- Interactive 3D structure preview with 3Dmol.js.
- pLDDT, pTM, ipTM, PDE, and runtime metric panels.
- A/B/C layouts and a bilingual UI that defaults to Chinese.
- Deterministic mock mode for UI development without the GPU service.

## Quick start

```bash
cd /path/to/openfold-demo
python3 app.py
```

Open <http://localhost:8080>. The UI defaults to Chinese. Click `English` in the top-right language switcher, or open `?lang=en` directly:

```text
http://localhost:8080/?variant=A&lang=en
```

The default prediction endpoint is:

```text
https://your-openfold-host/biology/openfold/openfold3/predict
```

The host above is a redacted placeholder, not a real service address. Set the actual endpoint through `OPENFOLD_URL` and keep internal hostnames and personal environment details out of source files and documentation.

If port 8080 is busy:

```bash
DEMO_PORT=8081 python3 app.py
```

Open <http://localhost:8081>.

## Service readiness

The upstream readiness probe is separate from the local proxy health endpoint:

```bash
curl -sS -X GET \
  "https://your-openfold-host/v1/health/ready" \
  -H "accept: application/json"
```

The service should return a response containing:

```json
{"object":"health.response","message":"ready","status":"ready"}
```

- `GET http://localhost:8080/api/health` checks the local demo proxy process and configuration.
- `GET https://<openfold-host>/v1/health/ready` checks whether upstream OpenFold is ready to receive predictions.

## Usage

1. Choose a preset or keep the default single-chain protein.
2. Edit protein, DNA, RNA, or ligand inputs.
3. Expand **Alignment and structure templates** for MSA/A3M, paired MSA, or CIF templates.
4. Expand **Request parameters** to set identifiers, sample count, and output format.
5. Click **Run OpenFold 3**.
6. Inspect the 3D structure, confidence panels, request/response JSON, and PDB/CIF output.

The default query-only MSA is intended for interface testing. For meaningful predictions, replace it with an appropriate homologous MSA from your production pipeline.

## Configuration

Settings are read when `app.py` starts:

| Variable | Default | Description |
| --- | --- | --- |
| `OPENFOLD_URL` | The endpoint above | Upstream OpenFold 3 prediction URL. |
| `OPENFOLD_VERIFY_TLS` | `0` | Set to `1` to verify the upstream TLS certificate. |
| `OPENFOLD_TIMEOUT` | `300` | Upstream prediction timeout in seconds. |
| `OPENFOLD_MOCK` | `0` | Return a deterministic mock structure without calling OpenFold. |
| `DEMO_HOST` | `localhost` | Local bind address. |
| `DEMO_PORT` | `8080` | Local HTTP port. |

Example:

```bash
OPENFOLD_URL="https://your-openfold-host/biology/openfold/openfold3/predict" \
OPENFOLD_VERIFY_TLS=0 \
OPENFOLD_TIMEOUT=300 \
python3 app.py
```

Mock mode:

```bash
OPENFOLD_MOCK=1 python3 app.py
```

## Supported inputs

- `protein`: sequence and `msa`, with optional paired MSA and CIF structural templates.
- `dna`: A/T/C/G characters only.
- `rna`: A/U/C/G characters only, with MSA support.
- `ligand`: exactly one of `ccd_codes` or `smiles`.
- Sequences must contain 1–4096 characters.
- Protein and RNA inputs require `msa` or `paired_msa`.
- The first MSA sequence must match the input sequence.
- `diffusion_samples` must be an integer from 1 to 5.
- `output_format` must be `pdb` or `cif`.

## API

### `GET /api/health`

```bash
curl -sS http://localhost:8080/api/health
```

Returns local proxy configuration and mock-mode status. It does not replace the upstream `/v1/health/ready` probe.

### `POST /api/predict`

The proxy validates the request and forwards it to `OPENFOLD_URL`:

```bash
curl -sS -X POST \
  "http://localhost:8080/api/predict" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "request_id": "my_first_prediction",
    "inputs": [{
      "input_id": "my_first_prediction",
      "molecules": [{
        "type": "protein",
        "sequence": "MKTVRQERLKSIVR",
        "msa": {"main": {"a3m": {"alignment": ">query\nMKTVRQERLKSIVR", "format": "a3m"}}}
      }],
      "diffusion_samples": 1,
      "output_format": "pdb"
    }]
  }'
```

Network failures return `502`; upstream timeouts return `504`.

## Layouts and language

| Variant | URL | Purpose |
| --- | --- | --- |
| A | `?variant=A` | Lab console with input builder, 3D viewer, metrics, and recent runs. |
| B | `?variant=B` | Guided workflow for configuration, prediction, and review. |
| C | `?variant=C` | Results-first layout with a compact input drawer and larger viewer. |

Combine layout and language parameters, for example `?variant=B&lang=en`.

The 3D viewer uses the following wheel behavior:

- Scroll up: zoom in.
- Scroll down: zoom out.

## Troubleshooting

### Prediction says “Unable to connect to the OpenFold service”

1. Confirm `/v1/health/ready` returns `"status":"ready"`.
2. Confirm `OPENFOLD_URL` contains the slash before `/biology/...`.
3. Check the `Upstream` URL printed by `app.py`.
4. Restart the Python process after changing `OPENFOLD_URL`; environment variables are read at startup.
5. Confirm the Python process can reach the internal OpenFold host and does not need an inherited proxy.
6. If the upstream certificate is trusted, try `OPENFOLD_VERIFY_TLS=1`.

### The 3D viewer is empty

3Dmol.js is loaded from a public CDN. Check access to `https://3dmol.csb.pitt.edu/`. Request JSON and structure text remain available if the 3D asset cannot load.

## Project structure

```text
.
├── app.py                 # Static server, validation, and same-origin proxy
├── static/
│   ├── index.html         # UI entry point and CDN assets
│   ├── app.js             # Bilingual state, input builder, API, viewer, and layouts
│   └── styles.css         # Responsive workbench styling
├── README.md              # Chinese primary documentation
├── README.en.md           # English documentation
└── .gitignore
```

## Security notes

This is a local demo/prototype, not a production gateway:

- The default bind address is loopback; `DEMO_HOST=0.0.0.0` exposes it to the network.
- There is no authentication, authorization, rate limiting, queue management, or persistent job storage.
- CORS headers are permissive for local development.
- TLS verification is disabled by default for internal demo endpoints; review this before deployment.
- Do not expose the proxy without access control and proper TLS handling.
- Treat submitted sequences, MSAs, templates, and returned structures as potentially sensitive data.

## Reference

[NVIDIA BioNeMo OpenFold 3 request examples](https://docs.nvidia.com/nim/bionemo/openfold3/latest/example-requests.html)
