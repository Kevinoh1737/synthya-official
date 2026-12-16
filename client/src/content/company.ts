/** Shared public content for the website and Korean company profile.
 * Edit facts, product copy and evidence here; presentation order lives in Overview.
 * Both surfaces update from this source on the next build (no production auto-publish).
 */
export const companyContent = {
  email: "business@synthya.ai",
  purpose: {
    ko: "설계사를 대체하는 AI가 아닌, 설계팀이 더 많은 프로젝트에 집중할 수 있도록 돕는 업무 자동화.",
    en: "The goal is not to replace engineers. It is to give the team more capacity for the work that needs them.",
  },
  responsibility: {
    ko: "회사 규칙에 따른 반복 업무는 AI 에이전트에게. 기준 설정과 예외 판단, 결과 검토는 설계자에게.",
    en: "Delegate rule-based work to AI agents. Keep standards, exception handling and final review with your engineers.",
  },
  knowledgePolicy: {
    ko: "고객의 노하우를 경쟁사에 제공할 공통 능력으로 취급하지 않는 도입 원칙. 데이터 사용 범위·접근 권한·분리 요건은 고객별로 협의하고 검증.",
    en: "Company know-how is not positioned as a capability to resell to competitors. Data use, access and separation requirements are agreed and verified for each implementation.",
  },
};

export const products = {
  syncad: {
    name: "SynCAD",
    ko: {
      title: "새로 그리기 전에, 이미 그려진 도면부터 이해.",
      description: "설계사마다 다른 표기와 복잡하게 겹친 정보. 기존 도면의 맥락을 판독하고, 실측·계산·규칙 기반 작도로 연결하는 설계 업무 자동화.",
      summary: "기존 도면을 이해하고, 회사 규칙으로 반복 업무 실행.",
      features: ["도면 판독·실측·계산 연결", "규칙 기반 작도와 직접 수정", "피드백 기반 수정과 결과 검토"],
    },
    en: {
      title: "Understand the drawing. Then automate the work.",
      description: "Different drawing conventions. Dense, overlapping information. SynCAD connects interpretation of existing drawings to measurement, calculation and rule-based execution.",
      summary: "Understand existing drawings. Execute recurring work with company rules.",
      features: ["Drawing interpretation, measurement and calculation", "Rule-based drafting and direct editing", "Feedback-based correction and review"],
    },
  },
  synbim: {
    name: "SynBIM",
    ko: {
      title: "복잡한 MEP 도면을 분리하면, 연결과 간섭이 한눈에.",
      description: "2D Shop 도면을 3D로 전환하고, 모델 트리와 필터로 필요한 요소만 분리. 끊긴 경로는 집중해서 살펴보고, 간섭 위치는 2D와 3D에서 함께 확인.",
      summary: "복잡한 MEP를 요소별로 분리해, 끊김과 간섭을 쉽게 확인.",
      features: ["2D Shop 도면의 3D IFC 모델 전환", "모델 트리와 MEP 계통별 필터", "2D·3D 연동 간섭 위치 확인"],
    },
    en: {
      title: "Separate the systems. See the connections.",
      description: "Convert 2D Shop drawings to 3D. Isolate elements with the model tree and filters to inspect disconnected routes and compare clashes in linked 2D and 3D views.",
      summary: "Separate complex MEP systems. Inspect connections and clashes.",
      features: ["2D Shop drawings to 3D IFC models", "MEP model tree and system-level filters", "Linked 2D and 3D clash inspection"],
    },
  },
};

export const designOutputs = {
  ko: [
    ["설계 도면", "회사 규칙에 따른 팬·댐퍼·덕트 작도와 편집 가능한 레이어."],
    ["계산서", "실측값과 채택된 도면 형상을 계산 결과 갱신에 연결."],
    ["계통도", "완성된 설계 정보 또는 기존 프로젝트 파일에서 생성."],
    ["ISO 도면", "경로·치수·층 정보를 활용한 아이소메트릭 도면. 부족한 정보는 미확정 상태로 구분."],
  ],
  en: [
    ["Design drawing", "Rule-based fan, damper and duct drafting on an editable layer."],
    ["Calculation sheet", "Measurements and accepted drawing geometry connected to calculation updates."],
    ["Schematic", "From completed design information or existing project files."],
    ["ISO drawing", "Isometric output from available route, dimension and floor information. Missing information remains flagged."],
  ],
};

export const workflows = {
  autoFix: {
    ko: { title: "Auto Fix. 설계자의 판단을 에이전트의 수정으로.", description: "잘못 판독하거나 적용한 부분을 지적하고, 판단 근거와 수정 결과를 확인하는 과정. 예외 판단과 결과 검토는 설계자의 역할.", scope: "현재 적용 사례는 지원되는 제연설계 워크플로. 수정 범위는 업무별로 상이하며, 모든 도면·산출물에 공통 적용되는 기능은 아님. 야간 자동 규칙 반영은 현재 안내하는 확정 기능 범위에서 제외." },
    en: { title: "Auto Fix. Your judgment, the agent’s correction.", description: "Identify an issue, inspect the agent’s reasoning and review the correction. Engineers retain control of exceptions and acceptance.", scope: "Currently demonstrated in supported smoke-control workflows. Correction coverage depends on the workflow. Not available across every drawing type or output. Automatic overnight rule updates are not included in the confirmed feature scope shown here." },
  },
  simulation: {
    ko: { title: "작도 이후, 결과 확인과 설계 수정까지 이어지는 루프.", description: "시스템에 맞는 시뮬레이션을 연결하고, 설계 결과를 확인해 필요 시 수정하는 흐름으로 확장. 검토 기준과 수정 범위는 회사별로 구성.", scope: "CONTAM/FDS는 연동 사례. 엔진 연동과 전체 수정 루프의 자동화는 구분하며, 업무별로 연동 범위와 설계자 검토 단계를 설정." },
    en: { title: "Beyond drafting. A loop for checking design results.", description: "Connect the simulation engine suited to your system. Review the design results and revise where needed, with engineers defining the acceptance criteria.", scope: "CONTAM/FDS are connected examples. Engine integration does not by itself mean a fully automated revision loop; connections and engineer review steps are agreed for each workflow." },
  },
  bimFix: {
    ko: "사전에 정의된 설계 규칙에 따라 Auto Fix 에이전트가 간섭을 수정하고, 변경 내용을 연결된 2D Shop 도면에도 반영. 설계자는 수정 결과를 검토.",
    en: "The Auto Fix agent corrects clashes according to predefined design rules and reflects the changes in the linked 2D Shop drawing. Engineers review the corrected result.",
  },
};

export const productMedia = {
  cad: "/product/syncad-workspace-dark.png",
  bimOverview: "/product/synbim-model-filter.png",
  bimAll: "/product/synbim-filter-closeup-all.jpg",
  bimSP: "/product/synbim-filter-closeup-sp.jpg",
  clashList: "/product/synbim-clash-list.png",
  clash2d: "/product/synbim-clash13-2d.jpg",
  clashSolid: "/product/synbim-clash13-solid.jpg",
  clashGhost: "/product/synbim-clash13-ghost.jpg",
};

export const companyHistory = {
  ko: [
    ["2020–2024", "음성 AI 모델 직접 개발·운영", "음성 합성, 보이스 클로닝, 음성 인식, 노이즈 제거와 GPU 학습 인프라까지 축적한 모델 엔지니어링 경험"],
    ["2024", "글로벌 AI 오디오 제작 서비스", "여러 언어와 시장의 전문 콘텐츠 제작 업무를 실제로 운영하며 확보한 상용화 경험"],
    ["2025", "출판·온프레미스 AI로 확장", "상업 오디오북 제작과 보안이 중요한 전문 업무를 위한 온프레미스 AI 구축"],
    ["2026–", "생성 모델에서 설계 실행으로", "자체 브라우저 CAD 엔진, Omni Intelligence, 고객 전용 설계 에이전트로 이어지는 기술 전환"],
  ],
  en: [
    ["2020–2024", "Built and operated speech AI models", "In-house work across text-to-speech, voice cloning, speech recognition, denoising, and GPU training infrastructure."],
    ["2024", "Launched a global AI audio production service", "Production experience serving professional content workflows across multiple languages and markets."],
    ["2025", "Expanded into publishing and on-premise AI", "Commercial audiobook production and a security-sensitive, on-premise AI deployment for professional work."],
    ["2026–", "From generative models to design execution", "A proprietary browser CAD engine, Omni Intelligence, and private design agents for rule-driven engineering work."],
  ],
};
