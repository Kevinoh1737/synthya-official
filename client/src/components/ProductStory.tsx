import { ArrowRight, Check, FileText, Layers3, Ruler, ScanSearch } from "lucide-react";
import { AutoFixDiagram, SchematicDiagram, SimulationDiagram } from "@/components/WorkflowDiagrams";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { designOutputs, productMedia, workflows } from "@/content/company";


export function EvidenceImage({ src, alt, caption, priority = false }: { src: string; alt: string; caption: string; priority?: boolean }) {
  const [open, setOpen] = useState(false);
  const en = window.location.pathname.startsWith("/en/");
  const filterPanel = src.includes("synbim-filter-closeup-") ? `/product/synbim-panel-${src.includes("-all.") ? "all" : "sp"}.jpg` : null;
  const filterAlt = en ? "Actual model-tree filter selection" : "실제 모델 트리 필터 선택 상태";
  const dimensions = src.includes("synbim-filter-closeup-") ? [590, 225] : src.includes("synbim-filter-") ? [1400, 620] : src.includes("synbim-clash-list") ? [758, 1336] : /synbim-(detail|clash)/.test(src) ? [800, 480] : src.includes("synbim") ? [2744, 1814] : [1184, 851];
  return <figure className={`evidence-image ${src.includes("syncad-workspace") ? "evidence-cad" : ""}`}>
    <button type="button" onClick={() => setOpen(true)} aria-label={`${alt} (${en ? "Enlarge" : "확대"})`}>
      {filterPanel ? <span className="bim-filter-capture"><img src={filterPanel} alt={filterAlt} width={280} height={255}/><img src={src} alt={alt} width={590} height={225}/></span> : <img src={src} alt={alt} width={dimensions[0]} height={dimensions[1]} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />}
    </button>
    <figcaption><span>{caption}<button type="button" className="evidence-hint" onClick={() => setOpen(true)} aria-label={`${alt} — ${en ? "View larger" : "크게 보기"}`}>{en ? "View larger" : "크게 보기"}<ArrowRight size={16} aria-hidden="true"/></button></span></figcaption>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className={`evidence-dialog ${/synbim-(detail|clash)/.test(src) ? "evidence-dialog-detail" : ""}`} aria-describedby={undefined}><DialogTitle>{alt}</DialogTitle>{filterPanel ? <div className="bim-filter-capture"><img src={filterPanel} alt={filterAlt}/><img src={src} alt={alt}/></div> : <img src={src} alt={alt} />}</DialogContent></Dialog>
  </figure>;
}

function BimElevationConcept({ en }: { en: boolean }) {
  const [open, setOpen] = useState(false);
  const title = en ? "Elevation change · 3D and 2D Shop comparison" : "높이 변경 · 3D와 2D Shop 비교";
  const notice = en ? "SynBIM Auto Fix · Workflow concept" : "SynBIM Auto Fix · 작동 개념";
  const alt = en ? "Before and after concept: a duct rises over a pipe, while the 2D Shop drawing retains its plan route with updated elevation and UP/DN annotations." : "변경 전후 개념도: 덕트를 위로 올려 배관을 피하고, 2D Shop 도면에는 평면 경로를 유지하며 높이와 UP/DN 표기를 변경한 예시.";
  const src = "/product/synbim-elevation-concept-v2.png";
  return <figure className="bim-elevation-concept">
    <div className="bim-concept-notice">{notice}</div>
    <button className="bim-concept-image" type="button" onClick={() => setOpen(true)} aria-label={`${title} — ${en ? "Enlarge" : "확대"}`}><img src={src} width={1536} height={1024} loading="lazy" alt={alt}/></button>
    <figcaption><div><p>{en ? "Above: resolve the clash by changing elevation. Below: reflect the new levels in the 2D Shop drawing, without a sideways detour." : "위: 높이를 조정해 간섭 해소. 아래: 옆으로 우회하지 않고, 변경된 높이를 2D Shop 도면에 표시."}</p><p className="bim-concept-disclaimer">{en ? "Illustrative dimensions and levels; not to scale. Not a construction drawing." : "치수·높이는 설명용 예시이며 실제 축척과 다름. 시공용 도면이 아닌 개념 설명."}</p></div><button type="button" className="evidence-hint" onClick={() => setOpen(true)}>{en ? "Enlarge drawing" : "도면 크게 보기"}<ArrowRight size={16} aria-hidden="true"/></button></figcaption>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="bim-concept-dialog" aria-describedby={undefined}><div className="bim-concept-dialog-heading"><DialogTitle>{title}</DialogTitle><p>{notice}</p><p>{en ? "Scroll across the enlarged drawing to inspect the details." : "확대한 도면을 좌우로 이동하며 세부 표기를 확인하세요."}</p></div><div className="bim-concept-scroll" tabIndex={0} role="region" aria-label={title}><img src={src} width={1536} height={1024} alt={alt}/></div></DialogContent></Dialog>
  </figure>;
}

function BimViewControls({ en, ghost, setGhost }: { en: boolean; ghost: boolean; setGhost: (value: boolean) => void }) {
  return <div className="bim-view-controls" role="group" aria-label={en ? "3D viewing mode" : "3D 보기 모드"}>
    <button type="button" aria-label={en ? "Solid view" : "형상 보기"} title={en ? "Solid view" : "형상 보기"} aria-pressed={!ghost} onClick={() => setGhost(false)}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2.2 13 5v6l-5 2.8L3 11V5l5-2.8Z"/><path d="M8 8 13 5M8 8 3 5M8 8v5.8"/></svg></button>
    <button type="button" aria-label={en ? "Clash view" : "간섭 보기"} title={en ? "Clash view" : "간섭 보기"} aria-pressed={ghost} onClick={() => setGhost(true)}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.2" y="2.6" width="7" height="7" rx="1.4"/><rect x="6.8" y="6.4" width="7" height="7" rx="1.4"/><circle cx="8" cy="8" r="1.4" fill="currentColor" stroke="none"/></svg></button>
  </div>;
}

export function BimViewComparison({ en, ghost, setGhost }: { en: boolean; ghost: boolean; setGhost: (value: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const title = en ? "Same model · two viewing modes" : "같은 모델 · 두 가지 보기";
  const toggleLabel = en ? "Switch between solid and clash views" : "불투명·반투명 화면 전환";
  const images = <button type="button" className="bim-view-stack" onClick={() => setGhost(!ghost)} aria-label={toggleLabel}>
    <img src={productMedia.clashSolid} width={800} height={480} loading="lazy" alt={en ? "Opaque MEP elements at the selected location" : "선택한 위치의 불투명 MEP 모델"} aria-hidden={ghost} style={{ opacity: ghost ? 0 : 1 }}/>
    <img src={productMedia.clashGhost} width={800} height={480} loading="lazy" alt={en ? "The same view with translucent surroundings and highlighted clash" : "같은 위치의 주변 요소를 반투명으로 표시한 간섭 강조 화면"} aria-hidden={!ghost} style={{ opacity: ghost ? 1 : 0 }}/>
  </button>;
  const description = ghost ? (en ? "Translucent surroundings reveal the highlighted clash." : "주변 요소를 반투명으로 표시해 간섭 부위에 집중.") : (en ? "Opaque elements make the model geometry clear." : "불투명한 요소로 모델의 형상과 연결을 선명하게 확인.");
  return <figure className="evidence-image bim-view-comparison">
    {images}
    <figcaption><span><span className="bim-caption-mode"><span aria-live="polite">{description}</span><BimViewControls en={en} ghost={ghost} setGhost={setGhost}/></span><button type="button" className="evidence-hint" onClick={() => setOpen(true)}>{en ? "Enlarge comparison" : "크게 비교하기"}<ArrowRight size={16} aria-hidden="true"/></button></span></figcaption>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="evidence-dialog evidence-dialog-detail bim-comparison-dialog" aria-describedby={undefined}><DialogTitle>{title}</DialogTitle><BimViewControls en={en} ghost={ghost} setGhost={setGhost}/>{images}<p aria-live="polite">{description}</p></DialogContent></Dialog>
  </figure>;
}

export function ContactBlock({ en }: { en: boolean }) {
  return <section id="contact" className="relaunch-contact"><div className="site-shell">
    <h2>{en ? "Which task would you hand over first?" : "가장 먼저 맡기고 싶은 설계 업무는?"}</h2>
    <p>{en ? "Start with the drawings, rules and repetitive work your team already knows. Agree on a focused scope before expanding." : "지금 사용하는 도면과 설계 기준, 반복되는 업무부터. 작은 범위에서 확인하고, 검증된 업무부터 확대."}</p>
    <a className="button-primary" href="#demo-request" data-demo-request>{en ? "Request a consultation" : "상담 문의"}<ArrowRight size={18} /></a>
  </div></section>;
}

export function AutoFixStory({ en }: { en: boolean }) {
  const copy = workflows.autoFix[en ? "en" : "ko"];
  return <section id="workflow" className="story-section"><div className="site-shell">
    <div className="story-heading"><h2>{copy.title}</h2><p>{copy.description}</p></div>
    <AutoFixDiagram en={en}/>
    <p className="scope-note">{copy.scope}</p>
  </div></section>;
}

export function CadStory({ en }: { en: boolean }) {
  const outputs = designOutputs[en ? "en" : "ko"];
  const simulation = workflows.simulation[en ? "en" : "ko"];
  return <>
    <section id="drawing-understanding" className="story-section interpretation-section"><div className="site-shell">
      <div className="story-heading"><span className="story-label">{en ? "Drawing understanding" : "도면 판독 역량"}</span><h2>{en ? "Generating lines is only part of the problem." : "선을 그리는 것만으로는 풀리지 않는 설계 업무."}</h2><p>{en ? "A blank canvas starts from a defined instruction. An existing project starts with someone else’s conventions, densely layered information and relationships that must be understood before anything changes." : "빈 도면의 작도는 정해진 지시에서 시작하지만, 실제 프로젝트는 다른 사람이 그린 도면에서 시작. 작성자마다 다른 표현과 겹쳐 있는 정보, 수정 전에 파악해야 할 관계까지."}</p></div>
      <div className="interpretation-layout"><div className="interpretation-premise"><span>{en ? "The real starting point" : "실제 업무의 출발점"}</span><h3>{en ? "Not a blank canvas. A drawing with a history." : "빈 CAD가 아닌, 이미 설계가 담긴 도면."}</h3><p>{en ? "The challenge is identifying what a line represents, how elements relate and which information the next task needs." : "중요한 것은 선의 존재가 아니라 무엇을 의미하는지, 어떤 요소와 연결되는지, 다음 업무에 어떤 정보가 필요한지."}</p></div>
      <ol className="interpretation-points">{(en ? [
        ["Different drawing conventions", "Layer names, blocks, symbols and annotations vary between authors and companies."],
        ["Dense, overlapping information", "Geometry, dimensions and text need to be interpreted in context, not as isolated objects."],
        ["Evidence before execution", "Combine drawing metadata with visual interpretation, then use CAD measurement and engineering review to support the next step."]
      ] : [
        ["설계사마다 다른 작성 방식", "레이어 이름, 블록, 기호와 주석까지. 하나의 정형 템플릿만으로 설명하기 어려운 도면."],
        ["복잡하게 겹친 정보와 관계", "형상·치수·문자를 따로 보는 것을 넘어, 대상과 주변 맥락을 함께 파악해야 하는 작업."],
        ["실행으로 이어지는 판독 근거", "도면 메타데이터와 시각 판독을 결합하고, CAD 실측과 전문가 검토로 후속 업무의 근거를 보완."]
      ]).map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol></div>
    </div></section>
    <section className="story-section story-tint"><div className="site-shell">
      <div className="story-heading"><span className="story-label">{en ? "An extensible approach" : "분야를 넓혀가는 방식"}</span><h2>{en ? "A common foundation. Company-specific expertise." : "공통 기반 위에, 각 회사의 설계 전문성."}</h2><p>{en ? "SynCAD is not defined by one type of equipment. The expansion path combines drawing understanding and CAD execution with the rules, knowledge and acceptance criteria of each customer." : "SynCAD의 방향은 특정 설비 하나의 자동화가 아닌, 도면 판독과 CAD 실행 기반에 고객별 규칙·지식·검토 기준을 결합해 반복 업무를 넓혀가는 것."}</p></div>
      <ol className="expansion-flow">{(en ? [
        ["Common capabilities", "Drawing interpretation · CAD measurement · calculation linkage · drafting"],
        ["Customer-specific configuration", "Drawing conventions · domain rules · calculation methods · output requirements"],
        ["Validate, then expand", "Agree a task scope · test real inputs · engineer review · phased adoption"]
      ] : [
        ["공통 판독·실행 기반", "도면 판독 · CAD 실측 · 계산 연결 · 작도"],
        ["고객별 전문성 구성", "도면 작성 관행 · 도메인 규칙 · 계산 방식 · 산출물 조건"],
        ["실제 업무에서 검증 후 확대", "적용 범위 합의 · 실제 자료 검증 · 설계자 검토 · 단계적 도입"]
      ]).map(([h,p])=><li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ol>
      <p className="scope-note">{en ? "New domains require their own configuration, development and validation. One customer’s knowledge is not presented as a shared capability for competitors." : "새로운 분야에는 별도의 구성·개발·검증이 필요. 한 고객의 설계 지식을 다른 회사가 공유하는 공통 능력으로 취급하지 않는 원칙."}</p>
    </div></section>
    <section id="technology-in-action" className="story-section"><div className="site-shell">
      <div className="story-heading"><span className="availability">{en ? "Current application example" : "현재 적용 사례"}</span><h2>{en ? "Applied to smoke-control design. Built around a broader workflow." : "제연설계에서 확인하는, 반복 업무 자동화의 방식."}</h2><p>{en ? "The screen below shows one domain-specific application: interpret the existing drawing, measure, calculate and draft within agreed rules. It is an example of the workflow, not a claim of universal domain support." : "아래 화면은 기존 도면 판독부터 실측·계산·작도를 연결한 제연설계 적용 사례. SynCAD가 지향하는 업무 방식의 한 예시이며, 모든 분야에 즉시 적용된다는 의미는 아님."}</p></div>
      <EvidenceImage src={productMedia.cad} alt={en ? "SynCAD dark-mode drawing with a completed design layout" : "SynCAD 다크모드 실제 도면과 설계 결과"} caption={en ? "Current application example · smoke-control design · actual product screen" : "현재 적용 사례 · 제연설계 · 실제 제품 화면"}/>
      <div className="execution-strip">{(en ? [[ScanSearch,"Interpret"],[Ruler,"Measure"],[FileText,"Calculate"],[Layers3,"Draft & review"]] : [[ScanSearch,"도면 판독"],[Ruler,"CAD 실측"],[FileText,"계산 연결"],[Layers3,"작도·검토"]]).map(([Icon, label]) => { const Glyph = Icon as typeof ScanSearch; return <span key={String(label)}><Glyph size={20}/>{String(label)}</span>; })}</div>
    </div></section>
    <section className="story-section story-tint"><div className="site-shell"><div className="story-heading"><h2>{en ? "More than a finished drawing." : "도면 한 장으로 끝나지 않는 설계 업무."}</h2><p>{en ? "Output readiness is explicit. A generated drawing is not a substitute for engineering review." : "결과물마다 입력 조건과 제공 상태를 구분. 도면 생성과 설계 검증 완료는 서로 다른 단계."}</p></div>
      <div className="deliverable-grid">{outputs.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className="story-heading" style={{ marginTop: "3rem" }}><h2>{en ? "Two starting points. One schematic workflow." : "새로 완성한 설계도, 기존 프로젝트도 계통도로."}</h2></div>
      <SchematicDiagram en={en}/>
      <div className="output-edit-note"><h3>{en ? "Edit geometry. Update calculations." : "형상을 수정하고, 계산까지 갱신."}</h3><p>{en ? "Edit supported fan and duct geometry directly. Update calculations from the accepted result and check any outstanding review requirements." : "지원되는 팬·덕트 형상을 직접 수정하고, 채택된 결과로 계산을 갱신. 추가 검토가 필요한 상태도 함께 확인."}</p></div>
    </div></section>

    <AutoFixStory en={en}/>
    <section className="story-section story-tint"><div className="site-shell"><div className="story-heading"><h2>{simulation.title}</h2><p>{simulation.description}</p></div>
      <SimulationDiagram en={en}/>
      <p className="scope-note">{simulation.scope}</p>
    </div></section>
  </>;
}

export function BimStory({ en }: { en: boolean }) {
  const [ghost, setGhost] = useState(false);
  return <>
    <section id="model-filter" className="story-section"><div className="site-shell"><div className="story-heading"><p className="story-label">MODEL TREE & FILTERS</p><h2>{en ? "Isolate what matters. See where connections break." : "필요한 요소만 남기면, 끊긴 연결이 보이는 도면."}</h2><p>{en ? "Pipes, ducts and equipment overlap in a dense MEP drawing. Use the model tree and filters to separate systems and element types, follow their routes and inspect gaps and clashes without the surrounding visual noise." : "배관·덕트·설비가 한 도면에 겹쳐 있으면 연결 경로도, 문제 위치도 찾기 어려운 MEP 도면. 모델 트리와 필터로 계통·요소별로 분리해, 필요한 경로의 끊김과 간섭을 더 쉽게 확인."}</p></div>
      <div className="bim-filter-pair">
        <div><h3>{en ? "All MEP systems" : "전체 MEP 계통"}<ArrowRight size={18} aria-hidden="true"/></h3><EvidenceImage src={productMedia.bimAll} alt={en ? "Close-up of an actual SynBIM view with all systems enabled" : "전체 계통을 켠 SynBIM 실제 화면의 일부 확대"} caption={en ? "Multiple systems within a focused area" : "작은 구간에 함께 표시된 여러 계통"}/></div>
        <div><h3>{en ? "SP system only" : "SP 계통만 표시"}</h3><EvidenceImage src={productMedia.bimSP} alt={en ? "The same close-up with only SP selected" : "동일한 확대 구간에서 SP만 선택한 실제 화면"} caption={en ? "Isolate SP to follow its routes and connections" : "SP만 분리해 경로와 연결 상태에 집중"}/></div>
      </div>
      <p className="scope-note">{en ? "Actual product captures · same location, camera angle and zoom; only the system filter changes." : "실제 제품 화면 · 같은 위치·각도·배율에서 계통 필터만 변경한 비교."}</p>
      <div className="bim-benefits">{(en ? [["01 · Separate the elements", "Search by MEP system or IFC type. Show only the elements needed for your review and hide the rest."],["02 · Trace the gaps", "Follow an isolated route to inspect disconnected sections and connections that need more source information."],["03 · Compare clash locations", "Inspect a selected clash in linked 2D and 3D views to understand where elements overlap."]] : [["01 · 요소별로 분리", "MEP 계통·IFC 유형을 검색하고 선택. 검토할 요소만 표시하고 나머지는 숨김."],["02 · 끊김을 따라 확인", "분리된 경로를 따라가며 끊긴 구간과 원본 정보가 부족한 연결부를 집중 검토."],["03 · 간섭 위치 대조", "선택한 간섭을 2D 도면과 3D 모델에서 함께 확인해, 어떤 요소가 어디서 겹치는지 파악."]]).map(([h,p])=><article key={h}><Check size={20}/><h3>{h}</h3><p>{p}</p></article>)}</div>
      <p className="scope-note">{en ? "Filtering supports visual review. It does not mean every disconnected element is automatically detected or repaired." : "계통별 분리는 시각적 검토를 돕는 기능. 모든 끊김의 자동 검출·복구를 의미하지 않음."}</p>
    </div></section>
    <section className="story-section"><div className="site-shell"><div className="story-heading"><p className="story-label">ONE LOCATION · TWO VIEWS</p><h2>{en ? "The same clash. Two ways to understand it." : "같은 간섭 위치를, 2D와 3D에서 함께."}</h2><p>{en ? "Locate the crossing in the drawing, then inspect the overlapping elements in 3D. These close-up views show the same selected clash without revealing the overall project layout." : "2D 도면에서 교차 위치를 찾고, 3D에서 요소가 겹치는 형상을 확인. 전체 프로젝트 배치 대신 동일한 간섭 구간만 확대해 보여주는 실제 화면."}</p></div><div className="bim-detail-pair">
      <div className="bim-list-column"><p className="story-label">01 · {en ? "CLASH LIST" : "간섭 목록"}<ArrowRight size={16} aria-hidden="true"/></p><EvidenceImage src={productMedia.clashList} alt={en ? "SynBIM clash list — actual product screenshot" : "SynBIM 간섭 목록 실제 제품 화면"} caption={en ? "737 clashes in this sample · #13 shown in 2D and 3D" : "샘플 도면의 간섭 총 737건 · 2D·3D는 #13 사례"}/></div>
      <div><p className="story-label">02 · {en ? "2D LOCATION" : "2D 도면 위 위치"}<ArrowRight size={16} aria-hidden="true"/></p><EvidenceImage src={productMedia.clash2d} alt={en ? "Close-up of the selected clash in the 2D drawing" : "선택한 간섭 위치의 2D 도면 확대"} caption={en ? "Locate the selected elements in the drawing" : "복잡한 선 사이에서 선택한 요소의 위치 확인"}/></div>
      <div><p className="story-label">03 · {en ? "3D REVIEW" : "3D 형상 확인"}</p><BimViewComparison en={en} ghost={ghost} setGhost={setGhost}/></div>
      </div>
      <p className="scope-note bim-flow-note">{en ? "Actual product captures of the same clash. Enlarge the list to see the full screenshot (Korean UI); counts and timings apply to this sample." : "같은 간섭을 보여주는 실제 제품 캡처. 목록을 확대하면 전체 화면 확인 가능하며, 건수·처리 시간은 해당 샘플의 표시값."}</p>
      <div className="story-heading" style={{ marginTop: "3rem" }}><h2>{en ? "Auto Fix in 3D. Reflected in the 2D Shop drawing." : "Auto Fix로 3D 수정, 2D Shop 도면에도 반영."}</h2><p>{workflows.bimFix[en ? "en" : "ko"]}</p></div>
      <div id="bim-edit-sync"><BimElevationConcept en={en}/></div>
      </div></section>
    <section className="story-section story-tint"><div className="site-shell"><div className="story-heading"><h2>{en ? "From conversion to clearer MEP review." : "3D 전환에서 끝나지 않는 MEP 검토."}</h2><p>{en ? "Turn 2D Shop drawings into 3D IFC models, separate the systems and compare clash locations. Reconstruction depends on the information available in the source drawing." : "2D Shop 도면을 3D IFC 모델로 전환하고, 계통을 분리해 연결 상태와 간섭 위치를 검토. 재구성 범위는 원본 도면에 담긴 정보에 따라 결정."}</p></div>
      <div className="roadmap-columns"><article><span className="availability">{en ? "Core workflow" : "핵심 작업 흐름"}</span><h3>{en ? "Convert and inspect" : "변환하고 확인"}</h3><ul>{(en ? ["2D Shop drawing to a 3D IFC model", "Model tree and system/type filters", "Clash location review in 2D and 3D", "Rule-based Auto Fix corrections reflected in the linked 2D Shop drawing"] : ["2D Shop 도면의 3D IFC 모델 전환", "모델 트리와 계통·유형별 필터", "2D·3D에서 간섭 위치 대조", "규칙 기반 Auto Fix 수정 내용을 2D Shop 도면에 반영"]).map(x=><li key={x}>{x}</li>)}</ul></article><article><span className="availability">{en ? "Product direction / not current delivery" : "향후 확장 방향 · 현재 제공 범위 아님"}</span><h3>{en ? "From review to coordination" : "검토에서 조정으로"}</h3><ol>{(en ? ["Structural walls and columns alongside MEP", "Field-scan comparison and coordinated 2D/3D updates"] : ["구조벽·기둥과 MEP의 통합 검토", "현장 스캔 대조와 2D·3D 위치 보정"]).map(x=><li key={x}>{x}</li>)}</ol></article></div>
    </div></section>
  </>;
}
