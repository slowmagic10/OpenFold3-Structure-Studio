# OpenFold 3 结构工作台

> 面向本地 OpenFold 3 服务的中文交互演示项目：配置分子输入，通过同源 Python 代理提交预测，并查看结构、置信度与运行指标。

[English documentation](README.en.md)

## 项目简介

这是一个轻量级的 OpenFold 3 本地部署演示，包含：

- 蛋白质、DNA、RNA 和配体输入构建器。
- Python 标准库实现的同源代理 `/api/predict`，避免浏览器直接访问上游服务。
- MSA/A3M 编辑、配对 MSA、可选 CIF 结构模板上传，以及 PDB/CIF 输出选择。
- 基于 3Dmol.js 的交互式三维结构预览，滚轮上推放大、下推缩小。
- pLDDT、pTM、ipTM、PDE 和运行时间指标展示。
- A/B/C 三种布局，以及默认中文、可切换英文的双语界面。
- GPU 服务不可用时可使用确定性的模拟模式进行界面联调。

## 快速启动

```bash
cd "/Users/nick/Documents/ChatGPT/bootcamp demo"
python3 app.py
```

浏览器打开 <http://127.0.0.1:8080>。界面默认显示中文；点击右上角 `English`，或直接访问 `?lang=en` 切换英文，例如：

```text
http://127.0.0.1:8080/?variant=A&lang=en
```

默认预测地址：

```text
https://openfold-runai-test.runai-inference.runai.cm.cluster/biology/openfold/openfold3/predict
```

如果 8080 端口已被占用：

```bash
DEMO_PORT=8081 python3 app.py
```

然后打开 <http://127.0.0.1:8081>。

## 服务健康检查

上游 OpenFold 的就绪检查地址与本地代理健康接口不同：

```bash
curl -sS -X GET \
  "https://openfold-runai-test.runai-inference.runai.cm.cluster/v1/health/ready" \
  -H "accept: application/json"
```

服务正常时应返回包含以下内容的 JSON：

```json
{"object":"health.response","message":"ready","status":"ready"}
```

- `GET http://127.0.0.1:8080/api/health`：检查本地演示代理的进程和配置。
- `GET https://<openfold-host>/v1/health/ready`：检查上游 OpenFold 是否已准备好接收请求。

## 使用流程

1. 选择预设，或使用默认的单链蛋白。
2. 编辑蛋白质、DNA、RNA 序列或配体输入。
3. 展开“对齐与结构模板”，编辑 MSA/A3M、配对 MSA 或上传 CIF 模板。
4. 展开“请求参数”，设置请求名称、采样数和输出格式。
5. 点击“运行 OpenFold 3”。
6. 查看三维结构、置信度、请求/响应 JSON，并下载 PDB/CIF。

默认只含 query 的 MSA 适合界面联调。要获得有意义的预测结果，应替换为实际同源序列搜索流程生成的 MSA。

## 配置项

配置在 `app.py` 启动时从环境变量读取：

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `OPENFOLD_URL` | 上面列出的预测地址 | 上游 OpenFold 3 预测 URL。 |
| `OPENFOLD_VERIFY_TLS` | `0` | 设置为 `1` 后校验上游 TLS 证书。默认值适合内部/自签名演示服务。 |
| `OPENFOLD_TIMEOUT` | `300` | 上游预测超时时间，单位为秒。 |
| `OPENFOLD_MOCK` | `0` | 设置为 `1` 后返回模拟结构，不调用 OpenFold。 |
| `DEMO_HOST` | `127.0.0.1` | 本地绑定地址。 |
| `DEMO_PORT` | `8080` | 本地 HTTP 端口。 |

显式设置服务地址：

```bash
OPENFOLD_URL="https://openfold-runai-test.runai-inference.runai.cm.cluster/biology/openfold/openfold3/predict" \
OPENFOLD_VERIFY_TLS=0 \
OPENFOLD_TIMEOUT=300 \
python3 app.py
```

模拟模式：

```bash
OPENFOLD_MOCK=1 python3 app.py
```

## 支持的输入与校验

- `protein`：序列和 `msa`，可选配对 MSA、CIF 结构模板。
- `dna`：只允许 A/T/C/G。
- `rna`：只允许 A/U/C/G，并支持 MSA。
- `ligand`：`ccd_codes` 与 `smiles` 二选一。
- 序列长度必须为 1–4096 个字符。
- 蛋白质和 RNA 必须提供 `msa` 或 `paired_msa`。
- MSA 第一条序列必须与输入序列一致。
- `diffusion_samples` 必须是 1–5 的整数。
- `output_format` 必须是 `pdb` 或 `cif`。

## API

### `GET /api/health`

```bash
curl -sS http://127.0.0.1:8080/api/health
```

返回本地代理配置以及是否启用了模拟模式。它不会替代上游的 `/v1/health/ready`。

### `POST /api/predict`

代理会校验请求后转发到 `OPENFOLD_URL`。请求示例：

```bash
curl -sS -X POST \
  "http://127.0.0.1:8080/api/predict" \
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

网络失败返回 `502`，上游请求超时返回 `504`。

## 页面布局

| 变体 | URL | 用途 |
| --- | --- | --- |
| A | `?variant=A` | 实验控制台：输入构建器、三维预览、指标和最近运行。 |
| B | `?variant=B` | 引导式流程：配置、预测、检查三个步骤。 |
| C | `?variant=C` | 结果优先：紧凑输入抽屉和更大的三维查看区域。 |

语言参数可以和布局参数组合，例如 `?variant=B&lang=en`。

## 常见问题

### 页面能打开，但预测提示无法连接 OpenFold 服务

1. 确认 `/v1/health/ready` 返回 `"status":"ready"`。
2. 确认 `OPENFOLD_URL` 的主机名和 `/biology/...` 之间包含 `/`。
3. 查看 `app.py` 启动时打印的 `Upstream` 地址。
4. 修改 `OPENFOLD_URL` 后重启 Python 进程；环境变量只在启动时读取。
5. 确认 Python 进程可以访问内网 OpenFold 主机，并且不需要继承系统代理。
6. 如果上游证书受信任，可以尝试 `OPENFOLD_VERIFY_TLS=1`。

### 三维查看器为空

3Dmol.js 从公共 CDN 加载。请检查浏览器是否能访问 `https://3dmol.csb.pitt.edu/`。即使三维资源加载失败，响应 JSON 和结构文本仍可用于检查结果。

## 项目结构

```text
.
├── app.py                 # 静态服务器、请求校验和同源代理
├── static/
│   ├── index.html         # 界面入口和 CDN 资源
│   ├── app.js             # 双语状态、输入构建器、API、查看器和布局
│   └── styles.css         # 响应式工作台样式
├── README.md              # 中文主文档
├── README.en.md           # English documentation
└── .gitignore
```

## 安全说明

这是本地演示/原型，不是生产网关：

- 默认绑定回环地址；设置 `DEMO_HOST=0.0.0.0` 会暴露到网络。
- 没有身份认证、权限控制、限流、任务队列或持久化记录。
- CORS 响应头较宽松，方便本地开发。
- 默认关闭 TLS 证书校验，生产部署前必须重新评估。
- 不要在没有访问控制和正确 TLS 配置的情况下公开代理。
- 应将提交的序列、MSA、模板和返回结构视为潜在敏感数据。

## 参考资料

[NVIDIA BioNeMo OpenFold 3 请求示例](https://docs.nvidia.com/nim/bionemo/openfold3/latest/example-requests.html)

