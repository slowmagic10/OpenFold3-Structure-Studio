/* global $3Dmol */

const DEFAULT_SEQUENCE = "MKTVRQERLKSIVR";
const VARIANTS = {
  A: "variantA",
  B: "variantB",
  C: "variantC",
};

const TEXT = {
  zh: {
    documentTitle: "OpenFold 3 · 结构工作台",
    documentDescription: "OpenFold 3 本地结构预测演示",
    variantA: "实验控制台",
    variantB: "引导式运行",
    variantC: "结果优先",
    presetSingle: "单链蛋白", presetProteinDna: "蛋白 · DNA", presetLigand: "蛋白 · 配体", presetComplex: "双链复合物",
    protein: "蛋白质", dna: "DNA", rna: "RNA", ligand: "配体",
    idle: "待运行", running: "运行中", success: "已完成", error: "错误",
    eyebrow: "OPENFOLD 3 / 本地结构工作台",
    brandTitle: "结构工作台", brandSub: "OpenFold 3 · 本地推理",
    mockService: "模拟服务", proxyOffline: "代理离线", localService: "本地服务", upstreamOffline: "上游未就绪",
    checkService: "检查服务", language: "语言", languageZh: "中文", languageEn: "English",
    titleA: "OpenFold 3 结构预测", ledeA: "配置蛋白质、核酸或配体系统，提交到本地推理服务，并查看结构与置信度。",
    titleB: "结构预测流程", ledeB: "将 OpenFold 3 请求拆分为配置分子、提交预测和查看结果三个步骤，适合日常分析与演示。",
    titleC: "预测结果", ledeC: "输入配置位于左侧，结构、置信度和运行指标集中显示在结果区域。",
    resetForm: "重置表单",
    inputBuilder: "输入构建器", inputKicker: "配置生物分子系统", inputStep: "01 / 输入",
    ready: "准备就绪", localGpu: "本地 GPU", runningNow: "正在预测", runOpenFold: "▶ 运行 OpenFold 3", calculating: "正在计算…", stopRequest: "停止请求",
    initialStatus: "先校验输入，再发送到本地服务", submitting: "提交请求中…", completed: "预测完成 · 结构已就绪", requestStopped: "请求已停止",
    quickStart: "快速开始", current: "当前", custom: "自定义", moleculeSystem: "分子系统", addMolecule: "＋ 添加分子",
    requestParams: "请求参数", optionalTag: "可选标签", inputName: "输入名称", requestName: "请求名称", samplingOutput: "采样与输出", predictionConfig: "预测配置",
    helperSamples: "diffusion_samples：1-5 个独立结构；PDB 更适合快速查看，CIF 保留更多信息",
    diffusionSampling: "扩散采样", outputFormat: "输出格式", msa: "MSA", loaded: "已载入",
    chain: "链", ligandConfigured: "配体已配置", msaLoaded: "MSA 已载入", msaPending: "待配置 MSA", expand: "点击展开", remove: "移除",
    moleculeSettings: "分子设置", moleculeType: "分子类型", optional: "可选", chainId: "链 ID",
    sequence: "序列", sequenceProteinHelp: "标准单字母氨基酸；不含空格、数字或 FASTA 头信息", sequenceNucleicHelp: "只输入标准核酸字母",
    alignmentTemplates: "对齐与结构模板", msaPairedCif: "MSA、配对 MSA、CIF", msaLabel: "MSA · A3M", required: "必填", msaHelp: "第一条序列必须与上面的输入序列完全一致",
    pairedMsa: "配对 MSA", structureTemplate: "结构模板", optionalCif: "可选 · CIF", eitherOne: "二选一", ligandInput: "配体输入方式", ccdCode: "CCD 编号", smilesString: "SMILES 字符串",
    ccdPlaceholder: "ATP", smilesPlaceholder: "CC(=O)OC1=CC=CC=C1C(=O)O",
    structure: "预测结构", viewer: "三维视图", structurePreview: "结构预览", predictedStructure: "预测坐标将在这里显示", highestRank: "最高排名样本 01", interactive: "可交互",
    waitingRun: "等待运行", waitingStructure: "等待结构模型", waitingStructureHelp: "提交预测后，坐标模型将在此处显示，支持旋转、缩放和置信度查看。", modelCartoon: "模型 01 · 卡通", notLoaded: "未加载模型", threeD: "3D 视图", noCoordinates: "暂无坐标", resetView: "重置视角", zoomModel: "放大模型",
    wheelHint: "滚轮上推放大 · 下推缩小", confidenceLegend: "低 → 高置信度", viewerUnavailable: "三维查看器不可用", viewerUnavailableHelp: "3Dmol.js 没有加载成功，但坐标文本和下载仍可用。",
    confidence: "置信度", modelQuality: "模型质量指标", score: "评分", perResidueConfidence: "逐残基置信度", globalFold: "整体折叠质量", interfaceConfidence: "界面置信度", predictedDistanceError: "预测距离误差",
    viewer3d: "三维视图", requestJson: "请求 JSON", responseJson: "响应 JSON", resultPlaceholderAfter: "结构已在上方显示。你可以切换标签查看完整请求、响应和坐标文本。", resultPlaceholder: "运行一次预测后，这里会开放请求、响应和结构下载。", noResponse: "暂无响应", noStructure: "暂无结构",
    recentRuns: "最近运行", sessionHistory: "当前会话内存记录", noHistory: "完成第一次预测后，这里会保留当前浏览器会话中的结果摘要。", clear: "清空",
    predictionSummary: "预测摘要", summaryResult: "结构预测结果", summaryWaiting: "等待提交预测", summaryResultHelp: "最高排名样本已在下方显示，可下载结构文件或查看原始响应。", summaryWaitingHelp: "配置分子并提交请求后，结构与评分将在这里汇总。", averagePlddt: "平均 pLDDT", system: "系统", samples: "采样数", status: "状态",
    runtime: "运行时间", runtimeKicker: "本地服务性能", runtimeMetrics: "运行指标", queue: "排队", prediction: "预测", total: "总计", waitingRequest: "等待请求", runtimeWaiting: "OpenFold 响应中的运行指标会显示在这里。",
    stepConfig: "配置", stepConfigHelp: "构建生物分子系统", stepPredict: "预测", stepPredictHelp: "发送到本地服务", stepReview: "检查", stepReviewHelp: "查看结构和评分",
    prevLayout: "上一个布局", nextLayout: "下一个布局", layoutSwitch: "布局切换",
    validationSamples: "diffusion_samples 必须是 1 到 5 的整数", validationMolecules: "至少添加一个分子", validationSequence: "分子 {index} 还没有序列", validationLength: "分子 {index} 超过 4096 个字符", validationProtein: "分子 {index} 的蛋白序列含非法字符", validationDna: "分子 {index} 的 DNA 序列含非法字符", validationRna: "分子 {index} 的 RNA 序列含非法字符", validationMsa: "分子 {index} 的 MSA 首条序列必须与输入序列一致", validationLigand: "分子 {index} 需要 CCD 编号或 SMILES",
    toastPredictionDone: "预测完成，结构已加载", toastStopped: "已停止当前请求", toastProxyMock: "代理在线 · 当前为模拟模式", toastProxyOnline: "本地代理在线", toastHealthFailed: "健康检查失败：{message}", toastPreset: "已载入示例：{label}", toastNoDownload: "还没有可下载的结构", templateLoaded: "已载入模板：{name}", completedTime: "完成 · {ms} ms",
    serverCannotConnect: "无法连接 OpenFold 服务", serverTimeout: "OpenFold 请求超时", proxyFailed: "代理请求失败", upstreamNonJson: "上游返回了非 JSON 错误",
  },
  en: {
    documentTitle: "OpenFold 3 · Structure Studio",
    documentDescription: "Local OpenFold 3 structure prediction demo",
    variantA: "Lab Console", variantB: "Guided Run", variantC: "Results First",
    presetSingle: "Single-chain protein", presetProteinDna: "Protein · DNA", presetLigand: "Protein · ligand", presetComplex: "Two-chain complex",
    protein: "Protein", dna: "DNA", rna: "RNA", ligand: "Ligand",
    idle: "Idle", running: "Running", success: "Complete", error: "Error",
    eyebrow: "OPENFOLD 3 / LOCAL STRUCTURE STUDIO",
    brandTitle: "Structure Studio", brandSub: "OpenFold 3 · Local Inference",
    mockService: "Mock service", proxyOffline: "Proxy offline", localService: "Local service", upstreamOffline: "Upstream not ready",
    checkService: "Check service", language: "Language", languageZh: "中文", languageEn: "English",
    titleA: "OpenFold 3 Structure Prediction", ledeA: "Configure protein, nucleic-acid, or ligand systems, submit them to the local inference service, and inspect structures and confidence.",
    titleB: "Structure Prediction Workflow", ledeB: "Work through three steps: configure molecules, submit a prediction, and review the result.",
    titleC: "Prediction Results", ledeC: "Input configuration stays on the left while structure, confidence, and runtime metrics are grouped in the results area.",
    resetForm: "Reset form",
    inputBuilder: "Input builder", inputKicker: "Configure the molecular system", inputStep: "01 / INPUT",
    ready: "Ready", localGpu: "Local GPU", runningNow: "Predicting", runOpenFold: "▶ Run OpenFold 3", calculating: "Computing…", stopRequest: "Stop request",
    initialStatus: "Validate the input before sending it to the local service", submitting: "Submitting request…", completed: "Prediction complete · structure ready", requestStopped: "Request stopped",
    quickStart: "Quick start", current: "Current", custom: "Custom", moleculeSystem: "Molecular system", addMolecule: "＋ Add molecule",
    requestParams: "Request parameters", optionalTag: "Optional label", inputName: "Input name", requestName: "Request name", samplingOutput: "Sampling and output", predictionConfig: "Prediction config",
    helperSamples: "diffusion_samples: 1–5 independent structures; PDB is convenient for quick viewing, while CIF preserves more information.",
    diffusionSampling: "Diffusion samples", outputFormat: "Output format", msa: "MSA", loaded: "loaded",
    chain: "Chain", ligandConfigured: "Ligand configured", msaLoaded: "MSA loaded", msaPending: "MSA not configured", expand: "Expand", remove: "Remove",
    moleculeSettings: "Molecule settings", moleculeType: "Molecule type", optional: "Optional", chainId: "Chain ID",
    sequence: "Sequence", sequenceProteinHelp: "Standard one-letter amino-acid codes; no spaces, numbers, or FASTA headers.", sequenceNucleicHelp: "Use standard nucleic-acid letters only.",
    alignmentTemplates: "Alignment and structure templates", msaPairedCif: "MSA, paired MSA, CIF", msaLabel: "MSA · A3M", required: "Required", msaHelp: "The first sequence must exactly match the input sequence above.",
    pairedMsa: "Paired MSA", structureTemplate: "Structure template", optionalCif: "Optional · CIF", eitherOne: "Choose one", ligandInput: "Ligand input", ccdCode: "CCD code", smilesString: "SMILES string",
    ccdPlaceholder: "ATP", smilesPlaceholder: "CC(=O)OC1=CC=CC=C1C(=O)O",
    structure: "Predicted structure", viewer: "3D view", structurePreview: "Structure preview", predictedStructure: "Prediction coordinates will appear here", highestRank: "Top-ranked sample 01", interactive: "Interactive",
    waitingRun: "Waiting to run", waitingStructure: "Waiting for structure", waitingStructureHelp: "Submit a prediction to display coordinates here. Rotate, zoom, and inspect confidence in the viewer.", modelCartoon: "Model 01 · Cartoon", notLoaded: "No model loaded", threeD: "3D view", noCoordinates: "No coordinates", resetView: "Reset view", zoomModel: "Zoom model",
    wheelHint: "Scroll up to zoom in · down to zoom out", confidenceLegend: "Low → high confidence", viewerUnavailable: "3D viewer unavailable", viewerUnavailableHelp: "3Dmol.js did not load, but coordinate text and downloads remain available.",
    confidence: "Confidence", modelQuality: "Model quality metrics", score: "Scores", perResidueConfidence: "Per-residue confidence", globalFold: "Global fold quality", interfaceConfidence: "Interface confidence", predictedDistanceError: "Predicted distance error",
    viewer3d: "3D view", requestJson: "Request JSON", responseJson: "Response JSON", resultPlaceholderAfter: "The structure is shown above. Switch tabs to inspect the full request, response, and coordinate text.", resultPlaceholder: "Run a prediction to unlock request, response, and structure output.", noResponse: "No response", noStructure: "No structure",
    recentRuns: "Recent runs", sessionHistory: "In-memory session history", noHistory: "Your first prediction will add a result summary to this browser session.", clear: "Clear",
    predictionSummary: "Prediction summary", summaryResult: "Structure prediction result", summaryWaiting: "Waiting for a prediction", summaryResultHelp: "The top-ranked sample is shown below. Download the structure or inspect the raw response.", summaryWaitingHelp: "Configure molecules and submit a request to summarize structure and scores here.", averagePlddt: "Average pLDDT", system: "System", samples: "Samples", status: "Status",
    runtime: "Runtime", runtimeKicker: "Local service performance", runtimeMetrics: "Runtime metrics", queue: "Queue", prediction: "Prediction", total: "Total", waitingRequest: "Waiting for request", runtimeWaiting: "Runtime metrics from the OpenFold response will appear here.",
    stepConfig: "Configure", stepConfigHelp: "Build the molecular system", stepPredict: "Predict", stepPredictHelp: "Send to the local service", stepReview: "Review", stepReviewHelp: "Inspect structure and scores",
    prevLayout: "Previous layout", nextLayout: "Next layout", layoutSwitch: "Layout switcher",
    validationSamples: "diffusion_samples must be an integer from 1 to 5", validationMolecules: "Add at least one molecule", validationSequence: "Molecule {index} has no sequence", validationLength: "Molecule {index} exceeds 4096 characters", validationProtein: "Molecule {index} contains invalid protein characters", validationDna: "Molecule {index} contains invalid DNA characters", validationRna: "Molecule {index} contains invalid RNA characters", validationMsa: "The first MSA sequence for molecule {index} must match the input sequence", validationLigand: "Molecule {index} needs a CCD code or SMILES",
    toastPredictionDone: "Prediction complete; structure loaded", toastStopped: "The current request was stopped", toastProxyMock: "Proxy online · mock mode", toastProxyOnline: "Local proxy online", toastHealthFailed: "Health check failed: {message}", toastPreset: "Loaded example: {label}", toastNoDownload: "There is no structure to download yet", templateLoaded: "Loaded template: {name}", completedTime: "Complete · {ms} ms",
    serverCannotConnect: "Unable to connect to the OpenFold service", serverTimeout: "The OpenFold request timed out", proxyFailed: "Proxy request failed", upstreamNonJson: "The upstream returned a non-JSON error",
  },
};

const presets = {
  single: {
    label: "单链蛋白",
    molecules: [{ type: "protein", id: "A", sequence: DEFAULT_SEQUENCE, msa: `>query\n${DEFAULT_SEQUENCE}` }],
  },
  proteinDna: {
    label: "蛋白 · DNA",
    molecules: [
      { type: "protein", id: "A", sequence: DEFAULT_SEQUENCE, msa: `>query\n${DEFAULT_SEQUENCE}` },
      { type: "dna", id: "B", sequence: "ATCGATCG" },
      { type: "dna", id: "C", sequence: "CGATCGAT" },
    ],
  },
  ligand: {
    label: "蛋白 · 配体",
    molecules: [
      { type: "protein", id: "A", sequence: DEFAULT_SEQUENCE, msa: `>query\n${DEFAULT_SEQUENCE}` },
      { type: "ligand", id: "L", ccd_codes: "ATP" },
    ],
  },
  complex: {
    label: "双链复合物",
    molecules: [
      { type: "protein", id: "A", sequence: "VLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDLSHGSAQVKGHGKKVADALTNAVAHVDDMPNALSALSDLHAHKLRVDPVNFKLLSHCLLVTLAAHLPAEFTPAVHASLDKFLASVSTVLTSKYR", msa: ">chain_A\nVLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDLSHGSAQVKGHGKKVADALTNAVAHVDDMPNALSALSDLHAHKLRVDPVNFKLLSHCLLVTLAAHLPAEFTPAVHASLDKFLASVSTVLTSKYR" },
      { type: "protein", id: "B", sequence: "VHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH", msa: ">chain_B\nVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH" },
    ],
  },
};

const state = {
  variant: new URLSearchParams(location.search).get("variant")?.toUpperCase() || "A",
  lang: new URLSearchParams(location.search).get("lang") === "en" ? "en" : "zh",
  preset: "single",
  molecules: clone(presets.single.molecules),
  inputId: "my_first_prediction",
  requestId: "",
  samples: 1,
  outputFormat: "pdb",
  activeTab: "viewer",
  status: "idle",
  response: null,
  error: "",
  health: null,
  history: [],
  controller: null,
};

if (!VARIANTS[state.variant]) state.variant = "A";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function t(key, values = {}) {
  const template = TEXT[state.lang]?.[key] || TEXT.zh[key] || key;
  return template.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ""));
}

function countLabel(count, zhUnit, enSingular, enPlural = `${enSingular}s`, zhPrefix = "个") {
  return state.lang === "zh" ? `${count} ${zhPrefix}${zhUnit}` : `${count} ${count === 1 ? enSingular : enPlural}`;
}

function listSeparator() {
  return state.lang === "zh" ? "；" : "; ";
}

function chainLabel(id) {
  return state.lang === "zh" ? `${t("chain")} ${id}` : `${t("chain")} ${id}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}

function slug(value) {
  return String(value || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 128) || "input_id_0";
}

function firstSequenceFromMsa(msa) {
  const lines = String(msa || "").split(/\r?\n/).filter((line) => line && !line.startsWith(">"));
  return (lines[0] || "").replace(/[-\s]/g, "").toUpperCase();
}

function makeMsa(molecule) {
  return molecule.msa || `>query\n${molecule.sequence || ""}`;
}

function moleculeLabel(type) {
  return { protein: t("protein"), dna: t("dna"), rna: t("rna"), ligand: t("ligand") }[type] || type;
}

function statusLabel(status) {
  return { idle: t("idle"), running: t("running"), success: t("success"), error: t("error") }[status] || status;
}

function getScore(key) {
  const score = state.response?.outputs?.[0]?.structures_with_scores?.[0]?.[key];
  return typeof score === "number" ? score : null;
}

function scoreText(key, digits = 1) {
  const score = getScore(key);
  return score == null ? "—" : score.toFixed(digits);
}

function scorePercent(key) {
  const score = getScore(key);
  if (score == null) return 0;
  return key === "complex_plddt_score" ? Math.min(100, score) : Math.min(100, score * 100);
}

function payloadFromState() {
  return {
    request_id: slug(state.requestId || `demo-${Date.now()}`),
    inputs: [{
      input_id: slug(state.inputId),
      molecules: state.molecules.map((molecule) => {
        const next = { type: molecule.type, id: molecule.id || undefined };
        if (["protein", "dna", "rna"].includes(molecule.type)) next.sequence = molecule.sequence.trim();
        if (["protein", "rna"].includes(molecule.type)) {
          next.msa = { main: { a3m: { alignment: makeMsa(molecule), format: "a3m" } } };
          if (molecule.pairedMsa?.trim()) next.paired_msa = { paired: { a3m: { alignment: molecule.pairedMsa.trim(), format: "a3m" } } };
          if (molecule.template?.structure) next.structural_templates = [{ structure: molecule.template.structure, format: "cif", name: molecule.template.name || "template_1" }];
        }
        if (molecule.type === "ligand") {
          if (molecule.ligandMode === "smiles") next.smiles = molecule.smiles?.trim();
          else next.ccd_codes = molecule.ccd_codes?.trim();
        }
        return next;
      }),
      diffusion_samples: Number(state.samples),
      output_format: state.outputFormat,
    }],
  };
}

function validateLocal() {
  const errors = [];
  if (!Number.isInteger(Number(state.samples)) || Number(state.samples) < 1 || Number(state.samples) > 5) errors.push(t("validationSamples"));
  if (!state.molecules.length) errors.push(t("validationMolecules"));
  state.molecules.forEach((molecule, index) => {
    if (["protein", "dna", "rna"].includes(molecule.type)) {
      const sequence = molecule.sequence.trim();
      if (!sequence) errors.push(t("validationSequence", { index: index + 1 }));
      if (sequence.length > 4096) errors.push(t("validationLength", { index: index + 1 }));
      if (molecule.type === "protein" && !/^[A-Za-z]+$/.test(sequence)) errors.push(t("validationProtein", { index: index + 1 }));
      if (molecule.type === "dna" && !/^[ATCGatcg]+$/.test(sequence)) errors.push(t("validationDna", { index: index + 1 }));
      if (molecule.type === "rna" && !/^[AUCGaucg]+$/.test(sequence)) errors.push(t("validationRna", { index: index + 1 }));
      if (["protein", "rna"].includes(molecule.type) && firstSequenceFromMsa(makeMsa(molecule)) !== sequence.toUpperCase()) errors.push(t("validationMsa", { index: index + 1 }));
    }
    if (molecule.type === "ligand" && (!molecule.ccd_codes?.trim() && !molecule.smiles?.trim())) errors.push(t("validationLigand", { index: index + 1 }));
  });
  return errors;
}

function moleculeEditor(molecule, index) {
  const isSequence = ["protein", "dna", "rna"].includes(molecule.type);
  const isProtein = molecule.type === "protein";
  const isLigand = molecule.type === "ligand";
  const hasAdvanced = isProtein && (molecule.msa || molecule.pairedMsa || molecule.template);
  const openByDefault = index === 0;
  const moleculeId = molecule.id || String.fromCharCode(65 + index);
  const summaryStatus = isLigand ? t("ligandConfigured") : isProtein ? (hasAdvanced ? t("msaLoaded") : t("msaPending")) : t("expand");
  return `<details class="molecule-card" data-molecule-card="${index}" ${openByDefault ? "open" : ""}>
    <summary class="molecule-head"><strong>${String(index + 1).padStart(2, "0")} · ${moleculeLabel(molecule.type)}</strong><span>${chainLabel(escapeHtml(moleculeId))} · ${summaryStatus}</span>${state.molecules.length > 1 ? `<button class="remove-link" data-action="remove-molecule" data-index="${index}">${t("remove")}</button>` : ""}</summary>
    <div class="molecule-body">
      <details class="advanced-details molecule-settings"><summary><span>${t("moleculeSettings")}</span><em>${moleculeLabel(molecule.type)} · ${chainLabel(escapeHtml(moleculeId))}</em></summary><div class="advanced-body"><div class="inline-fields"><div class="field"><label>${t("moleculeType")} <em>type</em></label><select data-field="type" data-index="${index}"><option value="protein" ${molecule.type === "protein" ? "selected" : ""}>${t("protein")}</option><option value="dna" ${molecule.type === "dna" ? "selected" : ""}>${t("dna")}</option><option value="rna" ${molecule.type === "rna" ? "selected" : ""}>${t("rna")}</option><option value="ligand" ${molecule.type === "ligand" ? "selected" : ""}>${t("ligand")}</option></select></div>
      <div class="field"><label>${t("chainId")} <em>${t("optional")}</em></label><input type="text" value="${escapeHtml(moleculeId)}" data-field="id" data-index="${index}" maxlength="4" /></div></div></div></details>
      ${isSequence ? `<div class="field"><label>${t("sequence")} <em>${(molecule.sequence || "").length} / 4096</em></label><textarea class="sequence-input" data-field="sequence" data-index="${index}" spellcheck="false">${escapeHtml(molecule.sequence || "")}</textarea><p class="helper">${molecule.type === "protein" ? t("sequenceProteinHelp") : t("sequenceNucleicHelp")}</p></div>` : ""}
      ${isProtein ? `<details class="advanced-details"><summary><span>${t("alignmentTemplates")}</span><em>${t("msaPairedCif")}</em></summary><div class="advanced-body"><div class="field"><label>${t("msaLabel")} <em>${t("required")}</em></label><textarea class="msa-input" data-field="msa" data-index="${index}" spellcheck="false">${escapeHtml(makeMsa(molecule))}</textarea><p class="helper">${t("msaHelp")}</p></div>
        <div class="field"><label>${t("pairedMsa")} <em>${t("optional")}</em></label><textarea class="msa-input" data-field="pairedMsa" data-index="${index}" spellcheck="false" placeholder=">partner\n...">${escapeHtml(molecule.pairedMsa || "")}</textarea></div>
        <div class="field"><label>${t("structureTemplate")} <em>${t("optionalCif")}</em></label><input class="file-input" type="file" accept=".cif,.mmcif" data-file="template" data-index="${index}" />${molecule.template?.name ? `<p class="helper">${t("loaded")}${state.lang === "zh" ? "：" : ": "}${escapeHtml(molecule.template.name)}</p>` : ""}</div></div></details>` : ""}
      ${isLigand ? `<div class="field"><label>${t("ligandInput")}</label><div class="segmented" style="grid-template-columns: 1fr 1fr"><button class="${(molecule.ligandMode || "ccd") === "ccd" ? "active" : ""}" data-action="ligand-mode" data-index="${index}" data-mode="ccd">${t("ccdCode")}</button><button class="${molecule.ligandMode === "smiles" ? "active" : ""}" data-action="ligand-mode" data-index="${index}" data-mode="smiles">SMILES</button></div></div><div class="field"><label>${molecule.ligandMode === "smiles" ? t("smilesString") : t("ccdCode")}<em>${t("eitherOne")}</em></label><input type="text" value="${escapeHtml(molecule.ligandMode === "smiles" ? (molecule.smiles || "") : (molecule.ccd_codes || ""))}" placeholder="${molecule.ligandMode === "smiles" ? t("smilesPlaceholder") : t("ccdPlaceholder")}" data-field="${molecule.ligandMode === "smiles" ? "smiles" : "ccd_codes"}" data-index="${index}" /></div>` : ""}
    </div>
  </details>`;
}

function presetsMarkup() {
  return `<div class="preset-grid">${Object.entries(presets).map(([key, preset]) => `<button class="preset ${state.preset === key ? "active" : ""}" data-action="preset" data-preset="${key}"><b>${t(`preset${key[0].toUpperCase()}${key.slice(1)}`)}</b><span>${countLabel(preset.molecules.length, "分子", "molecule")}</span></button>`).join("")}</div>`;
}

function runCard() {
  return `<div class="run-card top-run-card"><div class="run-row"><strong>${state.status === "running" ? t("runningNow") : t("ready")}</strong><span class="mono">${state.status === "running" ? t("running") : t("localGpu")}</span></div><button class="button primary" data-action="run" ${state.status === "running" ? "disabled" : ""}>${state.status === "running" ? t("calculating") : t("runOpenFold")}</button>${state.status === "running" ? `<button class="button danger" data-action="cancel">${t("stopRequest")}</button>` : ""}<div class="status-line ${state.status === "error" ? "error" : state.status === "success" ? "ok" : state.status === "running" ? "running" : ""}">${state.error || (state.status === "success" ? t("completed") : t("initialStatus"))}</div></div>`;
}

function inputPanel(compact = false) {
  return `<section class="panel ${compact ? "drawer" : ""}">
    <div class="panel-header"><div><h2 class="panel-title">${t("inputBuilder")}</h2><p class="panel-kicker">${t("inputKicker")}</p></div><span class="eyebrow">${t("inputStep")}</span></div>
    ${runCard()}
    <div class="panel-body">
      <details class="advanced-details preset-details"><summary><span>${t("quickStart")}</span><em>${t("current")}${state.lang === "zh" ? "：" : ": "}${escapeHtml(state.preset === "custom" ? t("custom") : t(`preset${state.preset[0].toUpperCase()}${state.preset.slice(1)}`))}</em></summary><div class="advanced-body"><div class="preset-body">${presetsMarkup()}</div></div></details>
      <div class="section-label" style="margin-top:22px"><strong>${t("moleculeSystem")}</strong><span>${countLabel(state.molecules.length, "分子", "molecule")}</span></div>
      <div class="molecule-list">${state.molecules.map(moleculeEditor).join("")}</div>
      <div class="add-row"><button class="button" data-action="add-molecule">${t("addMolecule")}</button></div>
      <details class="advanced-details request-details"><summary><span>${t("requestParams")}</span><em>${countLabel(state.samples, "样本", "sample")} · ${state.outputFormat.toUpperCase()}</em></summary><div class="advanced-body"><div class="field"><label>${t("requestName")} <em>request_id</em></label><input type="text" value="${escapeHtml(state.requestId)}" placeholder="${t("optionalTag")}" data-global-field="requestId" /></div>
      <div class="field"><label>${t("inputName")} <em>input_id</em></label><input type="text" value="${escapeHtml(state.inputId)}" data-global-field="inputId" /></div>
      <div class="field"><label>${t("samplingOutput")} <em>${t("predictionConfig")}</em></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><input type="number" min="1" max="5" value="${state.samples}" data-global-field="samples" /><select data-global-field="outputFormat"><option value="pdb" ${state.outputFormat === "pdb" ? "selected" : ""}>PDB</option><option value="cif" ${state.outputFormat === "cif" ? "selected" : ""}>CIF</option></select></div><p class="helper">${t("helperSamples")}</p></div></div></details>
      <div class="config-strip"><div><span>${t("diffusionSampling")}</span><b>${countLabel(state.samples, "样本", "sample")}</b></div><div><span>${t("outputFormat")}</span><b>${state.outputFormat.toUpperCase()}</b></div><div><span>${t("msa")}</span><b>${countLabel(state.molecules.filter((m) => m.msa).length, "个已载入", "loaded MSA", "loaded MSAs", "")}</b></div></div>
    </div>
  </section>`;
}

function viewerPanel(large = false) {
  const structure = state.response?.outputs?.[0]?.structures_with_scores?.[0]?.structure;
  return `<section class="panel viewer-panel ${large ? "canvas-large" : ""}">
    <div class="panel-header"><div><h2 class="panel-title">${structure ? t("structure") : t("structurePreview")}</h2><p class="panel-kicker">${structure ? `${state.outputFormat.toUpperCase()} · ${t("highestRank")} · ${t("interactive")}` : t("predictedStructure")}</p></div><div class="variant-pill"><span class="service-dot"></span>${structure ? t("success") : t("waitingRun")}</div></div>
    <div class="viewer-shell"><div id="mol-viewer"></div>${structure ? "" : `<div class="viewer-placeholder"><div class="viewer-placeholder-inner"><div class="orbit"></div><h3>${t("waitingStructure")}</h3><p>${t("waitingStructureHelp")}</p></div></div>`}<div class="viewer-hud"><span class="hud-chip top">${structure ? t("modelCartoon") : t("notLoaded")}</span><span class="hud-chip bottom">${structure ? `${countLabel(state.molecules.length, "条链", "chain", "chains", "")} · pLDDT` : t("threeD")}</span><div class="viewer-controls"><button data-action="viewer-reset" title="${t("resetView")}">⌁</button><button data-action="viewer-zoom" title="${t("zoomModel")}">＋</button></div></div></div>
    <div class="viewer-caption"><span>${structure ? `OpenFold 3 · ${state.molecules.map((m) => m.id || "—").join(" / ")}` : t("noCoordinates")}</span><span class="wheel-hint">${t("wheelHint")}</span><span class="legend"><i class="legend-bar"></i><span>${t("confidenceLegend")}</span></span></div>
  </section>`;
}

function metricsPanel() {
  const items = [["complex_plddt_score", "pLDDT", "per-residue confidence", 100], ["ptm_score", "pTM", "global fold", 1], ["iptm_score", "ipTM", "interface confidence", 1], ["complex_pde_score", "PDE", "predicted distance error", null]];
  return `<section class="panel"><div class="panel-header"><div><h2 class="panel-title">${t("confidence")}</h2><p class="panel-kicker">${t("modelQuality")}</p></div><span class="eyebrow">${t("score")}</span></div><div class="panel-body"><div class="metric-grid">${items.map(([key, label, hint, max]) => { const value = scoreText(key); const pct = max ? Math.min(100, (getScore(key) || 0) / max * 100) : 0; const hintText = hint === "per-residue confidence" ? t("perResidueConfidence") : hint === "global fold" ? t("globalFold") : hint === "interface confidence" ? t("interfaceConfidence") : t("predictedDistanceError"); return `<div class="metric"><div class="metric-label">${label}</div><div class="metric-value ${value === "—" ? "empty" : "good"}">${value}</div><small>${hintText}</small>${max ? `<div class="score-bar"><i style="width:${pct}%"></i></div>` : ""}</div>`; }).join("")}</div></div></section>`;
}

function resultPanel() {
  const tabs = [["viewer", t("viewer3d")], ["request", t("requestJson")], ["response", t("responseJson")], ["structure", state.outputFormat.toUpperCase()]];
  let content = "";
  if (state.activeTab === "viewer") content = `<div class="result-placeholder">${state.response ? t("resultPlaceholderAfter") : t("resultPlaceholder")}</div>`;
  if (state.activeTab === "request") content = `<pre class="code-view">${escapeHtml(JSON.stringify(payloadFromState(), null, 2))}</pre>`;
  if (state.activeTab === "response") content = `<pre class="code-view">${escapeHtml(state.response ? JSON.stringify(state.response, null, 2) : t("noResponse"))}</pre>`;
  if (state.activeTab === "structure") content = `<pre class="code-view">${escapeHtml(state.response?.outputs?.[0]?.structures_with_scores?.[0]?.structure || t("noStructure"))}</pre>`;
  return `<section class="panel result-panel"><div class="tabs">${tabs.map(([key, label]) => `<button class="tab ${state.activeTab === key ? "active" : ""}" data-action="tab" data-tab="${key}">${label}</button>`).join("")}</div>${content}</section>`;
}

function activityPanel() {
  if (!state.history.length) return `<section class="panel activity"><div class="panel-header"><div><h2 class="panel-title">${t("recentRuns")}</h2><p class="panel-kicker">${t("sessionHistory")}</p></div></div><div class="panel-body"><p class="subtle">${t("noHistory")}</p></div></section>`;
  return `<section class="panel activity"><div class="panel-header"><div><h2 class="panel-title">${t("recentRuns")}</h2><p class="panel-kicker">${t("sessionHistory")}</p></div><button class="button ghost" data-action="clear-history">${t("clear")}</button></div><div class="panel-body">${state.history.slice(0, 5).map((item) => `<div class="activity-item"><div class="activity-icon">✓</div><div class="activity-copy"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.time)} · ${item.format.toUpperCase()}</span></div><div class="activity-score">${item.score ?? "—"}</div></div>`).join("")}</div></section>`;
}

function hero(title, copy, action = "") {
  return `<div class="hero-row"><div><div class="eyebrow">${t("eyebrow")}</div><h1 class="page-title">${title}</h1><p class="lede">${copy}</p></div><div class="actions">${action}</div></div>`;
}

function renderA() {
  return `<div class="shell"><header class="topbar">${brand()}${topActions()}</header><main class="workspace"><div class="hero-row"><div><div class="eyebrow">${t("eyebrow")}</div><h1 class="page-title">${t("titleA")}</h1><p class="lede">${t("ledeA")}</p></div><div class="actions"><button class="button" data-action="clear">${t("resetForm")}</button></div></div><div class="layout-a"><div>${inputPanel()}</div><div>${viewerPanel()}${resultPanel()}</div><div class="right-rail">${metricsPanel()}${activityPanel()}</div></div></main>${switcher()}</div>`;
}

function renderB() {
  return `<div class="shell"><header class="topbar">${brand()}${topActions()}</header><main class="workspace">${hero(t("titleB"), t("ledeB"), `<button class="button" data-action="clear">${t("resetForm")}</button>`)}<div class="workflow"><div class="workflow-step active"><b>01 · ${t("stepConfig")}</b>${t("stepConfigHelp")}</div><div class="workflow-step ${state.status === "running" || state.status === "success" ? "active" : ""}"><b>02 · ${t("stepPredict")}</b>${t("stepPredictHelp")}</div><div class="workflow-step ${state.status === "success" ? "active" : ""}"><b>03 · ${t("stepReview")}</b>${t("stepReviewHelp")}</div></div><div class="layout-b"><div>${inputPanel()}${resultPanel()}</div><aside class="summary-card">${summaryCard()}${viewerPanel()}</aside></div></main>${switcher()}</div>`;
}

function renderC() {
  return `<div class="shell"><header class="topbar">${brand()}${topActions()}</header><main class="workspace">${hero(t("titleC"), t("ledeC"))}<div class="layout-c"><div>${inputPanel(true)}</div><div>${viewerPanel(true)}</div><div class="right-rail">${metricsPanel()}${runtimePanel()}${activityPanel()}</div></div></main>${switcher()}</div>`;
}

function brand() { return `<div class="brand"><div class="brand-mark">OF3</div><div class="brand-copy"><strong>${t("brandTitle")}</strong><span>${t("brandSub")}</span></div></div>`; }

function topActions() { return `<div class="top-actions"><div class="language-switch" role="group" aria-label="${t("language")}"><button class="${state.lang === "zh" ? "active" : ""}" data-action="language" data-lang="zh">${t("languageZh")}</button><button class="${state.lang === "en" ? "active" : ""}" data-action="language" data-lang="en">${t("languageEn")}</button></div><div class="service-pill"><span class="service-dot ${state.health?.ok === false ? "off" : ""}"></span>${state.health?.mock ? t("mockService") : state.health?.ok === false ? t("proxyOffline") : t("localService")}</div><button class="button ghost" data-action="health">${t("checkService")}</button></div>`; }

function summaryCard() {
  const score = getScore("complex_plddt_score");
  return `<section class="panel summary-card"><div class="summary-hero"><div class="eyebrow">${t("predictionSummary")}</div><h2>${state.response ? t("summaryResult") : t("summaryWaiting")}</h2><p class="subtle">${state.response ? t("summaryResultHelp") : t("summaryWaitingHelp")}</p><div class="summary-number"><strong>${score == null ? "—" : score.toFixed(1)}</strong><span>${t("averagePlddt")}</span></div><div class="score-bar"><i style="width:${score == null ? 0 : score}%"></i></div><div class="summary-list"><div><span>${t("system")}</span><b>${countLabel(state.molecules.length, "分子", "molecule")}</b></div><div><span>${t("samples")}</span><b>${countLabel(state.samples, "样本", "sample")}</b></div><div><span>${t("outputFormat")}</span><b>${state.outputFormat.toUpperCase()}</b></div><div><span>${t("status")}</span><b>${statusLabel(state.status)}</b></div></div></div></section>`;
}

function runtimePanel() {
  const metrics = state.response?.outputs?.[0]?.runtime_metrics;
  return `<section class="panel"><div class="panel-header"><div><h2 class="panel-title">${t("runtime")}</h2><p class="panel-kicker">${t("runtimeKicker")}</p></div><span class="eyebrow">${t("runtimeMetrics")}</span></div><div class="panel-body">${metrics ? `<div class="summary-list" style="margin-top:0"><div><span>${t("queue")}</span><b>${metrics.queue_time_ms ?? "—"} ms</b></div><div><span>${t("prediction")}</span><b>${metrics.prediction_time_ms ?? "—"} ms</b></div><div><span>${t("total")}</span><b>${metrics.total_time_ms ?? "—"} ms</b></div></div>` : `<div class="timeline"><div class="timeline-line"><i class="timeline-dot"></i></div><div class="timeline-copy"><strong>${t("waitingRequest")}</strong><span>${t("runtimeWaiting")}</span></div></div>`}</div></section>`;
}

function switcher() { return `<nav class="switcher" aria-label="${t("layoutSwitch")}"><button data-action="variant-prev" aria-label="${t("prevLayout")}">←</button><div class="switcher-label"><span>${state.variant}</span> · ${t(VARIANTS[state.variant])}</div><button data-action="variant-next" aria-label="${t("nextLayout")}">→</button></nav>`; }

function render() {
  document.getElementById("app").innerHTML = state.variant === "B" ? renderB() : state.variant === "C" ? renderC() : renderA();
  if (state.response) requestAnimationFrame(() => renderViewer());
}

function renderViewer() {
  const element = document.getElementById("mol-viewer");
  if (!element || !state.response) return;
  const structure = state.response.outputs?.[0]?.structures_with_scores?.[0]?.structure;
  if (!structure) return;
  if (!window.$3Dmol) {
    element.innerHTML = `<div class="viewer-placeholder"><div class="viewer-placeholder-inner"><h3>${t("viewerUnavailable")}</h3><p>${t("viewerUnavailableHelp")}</p></div></div>`;
    return;
  }
  const viewer = window.$3Dmol.createViewer(element, { backgroundColor: "#091114", antialias: true });
  viewer.addModel(structure, state.response.outputs?.[0]?.structures_with_scores?.[0]?.format || state.outputFormat);
  viewer.setStyle({}, { cartoon: { color: "spectrum", opacity: 0.95 }, stick: { radius: 0.12, colorscheme: "Jmol" } });
  viewer.zoomTo();
  viewer.render();
  // 统一滚轮语义：滚轮向上（deltaY < 0）放大，向下缩小。
  // 使用捕获阶段并停止后续传播，避免 3Dmol 默认方向再次叠加。
  element.addEventListener("wheel", (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const factor = event.deltaY < 0 ? 1.12 : 0.89;
    viewer.zoom(factor);
    viewer.render();
  }, { capture: true, passive: false });
  window.currentOpenFoldViewer = viewer;
}

function toast(message, isError = false) {
  const region = document.getElementById("toast-region");
  const item = document.createElement("div");
  item.className = `toast ${isError ? "error" : ""}`;
  item.textContent = message;
  region.appendChild(item);
  setTimeout(() => item.remove(), 4200);
}

function setVariant(next) {
  state.variant = next;
  const params = new URLSearchParams(location.search);
  params.set("variant", next);
  history.replaceState(null, "", `${location.pathname}?${params.toString()}`);
  render();
}

function setLanguage(next) {
  state.lang = next === "en" ? "en" : "zh";
  const params = new URLSearchParams(location.search);
  params.set("lang", state.lang);
  history.replaceState(null, "", `${location.pathname}?${params.toString()}`);
  document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
  document.title = t("documentTitle");
  document.querySelector('meta[name="description"]')?.setAttribute("content", t("documentDescription"));
  render();
}

function localizeServerError(message) {
  const known = {
    "无法连接 OpenFold 服务": "serverCannotConnect",
    "OpenFold 请求超时": "serverTimeout",
    "代理请求失败": "proxyFailed",
    "上游返回了非 JSON 错误": "upstreamNonJson",
  };
  return known[message] ? t(known[message]) : message;
}

function readDomState() {
  document.querySelectorAll("[data-global-field]").forEach((element) => { state[element.dataset.globalField] = element.value; });
  document.querySelectorAll("[data-molecule-card]").forEach((card) => {
    const index = Number(card.dataset.moleculeCard);
    const molecule = state.molecules[index];
    if (!molecule) return;
    card.querySelectorAll("[data-field]").forEach((element) => { molecule[element.dataset.field] = element.value; });
  });
}

async function runPrediction() {
  readDomState();
  const errors = validateLocal();
  if (errors.length) { state.error = errors[0]; state.status = "error"; render(); toast(errors.join(listSeparator()), true); return; }
  state.status = "running";
  state.error = t("submitting");
  state.response = null;
  state.activeTab = "viewer";
  state.controller = new AbortController();
  render();
  const started = performance.now();
  try {
    const response = await fetch("/api/predict", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payloadFromState()), signal: state.controller.signal });
    const body = await response.json();
    if (!response.ok) throw new Error(localizeServerError(body.error || body.detail || (body.details || []).join(listSeparator()) || `HTTP ${response.status}`));
    state.response = body;
    state.status = "success";
    state.error = t("completedTime", { ms: Math.round(performance.now() - started) });
    state.history.unshift({ name: state.inputId, format: state.outputFormat, score: scoreText("complex_plddt_score"), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
    toast(t("toastPredictionDone"));
  } catch (error) {
    if (error.name === "AbortError") { state.status = "idle"; state.error = t("requestStopped"); toast(t("toastStopped")); }
    else { state.status = "error"; state.error = localizeServerError(error.message); toast(state.error, true); }
  } finally {
    state.controller = null;
    render();
  }
}

async function checkHealth() {
  try { const response = await fetch("/api/health"); state.health = await response.json(); toast(state.health.mock ? t("toastProxyMock") : t("toastProxyOnline")); }
  catch (error) { state.health = { ok: false }; toast(t("toastHealthFailed", { message: error.message }), true); }
  render();
}

function loadPreset(key) {
  const preset = presets[key];
  if (!preset) return;
  state.preset = key;
  state.molecules = clone(preset.molecules).map((molecule) => ({ ...molecule, ligandMode: molecule.ligandMode || "ccd" }));
  state.response = null; state.status = "idle"; state.error = "";
  render();
  toast(t("toastPreset", { label: t(`preset${key[0].toUpperCase()}${key.slice(1)}`) }));
}

function addMolecule() { state.molecules.push({ type: "protein", id: String.fromCharCode(65 + state.molecules.length), sequence: DEFAULT_SEQUENCE, msa: `>query\n${DEFAULT_SEQUENCE}` }); state.preset = "custom"; render(); }

function downloadStructure() {
  const value = state.response?.outputs?.[0]?.structures_with_scores?.[0]?.structure;
  if (!value) { toast(t("toastNoDownload"), true); return; }
  const extension = state.response.outputs[0].structures_with_scores[0].format || state.outputFormat;
  const blob = new Blob([value], { type: "chemical/x-pdb" });
  const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = `${slug(state.inputId)}.${extension}`; link.click(); URL.revokeObjectURL(link.href);
}

document.addEventListener("click", (event) => {
  const element = event.target.closest("[data-action]");
  if (!element) return;
  const action = element.dataset.action;
  if (action === "run") runPrediction();
  if (action === "cancel") state.controller?.abort();
  if (action === "health") checkHealth();
  if (action === "language") setLanguage(element.dataset.lang);
  if (action === "clear") { state.molecules = clone(presets.single.molecules); state.preset = "single"; state.response = null; state.status = "idle"; state.error = ""; render(); }
  if (action === "preset") loadPreset(element.dataset.preset);
  if (action === "add-molecule") addMolecule();
  if (action === "remove-molecule") { event.preventDefault(); state.molecules.splice(Number(element.dataset.index), 1); render(); }
  if (action === "ligand-mode") { const molecule = state.molecules[Number(element.dataset.index)]; molecule.ligandMode = element.dataset.mode; render(); }
  if (action === "tab") { state.activeTab = element.dataset.tab; render(); }
  if (action === "clear-history") { state.history = []; render(); }
  if (action === "download") downloadStructure();
  if (action === "viewer-reset" && window.currentOpenFoldViewer) { window.currentOpenFoldViewer.rotate(0, "y"); window.currentOpenFoldViewer.zoomTo(); window.currentOpenFoldViewer.render(); }
  if (action === "viewer-zoom" && window.currentOpenFoldViewer) { window.currentOpenFoldViewer.zoom(1.2); window.currentOpenFoldViewer.render(); }
  if (action === "variant-prev" || action === "variant-next") { const keys = Object.keys(VARIANTS); const current = keys.indexOf(state.variant); const step = action === "variant-next" ? 1 : -1; setVariant(keys[(current + step + keys.length) % keys.length]); }
});

document.addEventListener("input", (event) => {
  const element = event.target;
  if (element.matches("[data-global-field]")) state[element.dataset.globalField] = element.value;
  if (element.matches("[data-field]")) { const molecule = state.molecules[Number(element.dataset.index)]; if (molecule) molecule[element.dataset.field] = element.value; }
});

document.addEventListener("change", async (event) => {
  const element = event.target;
  if (element.matches("select[data-field]")) { const molecule = state.molecules[Number(element.dataset.index)]; molecule[element.dataset.field] = element.value; state.preset = "custom"; render(); }
  if (element.matches("select[data-global-field]")) { state[element.dataset.globalField] = element.value; render(); }
  if (element.matches("[data-file=" + "template" + "]")) { const file = element.files?.[0]; if (!file) return; const content = await file.text(); state.molecules[Number(element.dataset.index)].template = { name: file.name, structure: content }; render(); toast(t("templateLoaded", { name: file.name })); }
});

document.addEventListener("keydown", (event) => {
  if (event.target.matches("input, textarea, select, [contenteditable]")) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const keys = Object.keys(VARIANTS); const current = keys.indexOf(state.variant); const step = event.key === "ArrowRight" ? 1 : -1; setVariant(keys[(current + step + keys.length) % keys.length]);
});

document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
document.title = t("documentTitle");
document.querySelector('meta[name="description"]')?.setAttribute("content", t("documentDescription"));
render();
checkHealth();
