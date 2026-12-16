import { ArrowDown, ArrowRight, CornerUpLeft, FileCheck2, FileText, FolderInput, GitMerge, MessageSquare, PencilRuler, ScanSearch, ShieldCheck, SlidersHorizontal, UserRound, Workflow } from "lucide-react";

type Props = { en: boolean };
const Arrow = () => <ArrowRight className="diagram-arrow" aria-hidden="true" />;

export function SchematicDiagram({ en }: Props) {
  return <figure className="workflow-diagram schematic-diagram" aria-label={en ? "Two alternative inputs lead to schematic generation" : "두 가지 입력 방식에서 계통도 생성으로 연결"}>
    <div className="schematic-inputs">
      <div className="diagram-input"><Workflow aria-hidden="true"/><div><strong>{en ? "Agent-completed design" : "에이전트가 완성한 설계"}</strong><p>{en ? "Use the completed design information" : "완성된 설계 정보 활용"}</p></div></div>
      <span className="diagram-or">{en ? "OR" : "또는"}</span>
      <div className="diagram-input"><FolderInput aria-hidden="true"/><div><strong>{en ? "Existing project files" : "완료 프로젝트 파일"}</strong><p>{en ? "Upload drawings + calculation sheets" : "도면 + 계산서 업로드"}</p></div></div>
    </div>
    <div className="diagram-merge" aria-hidden="true"><GitMerge/><ArrowRight/></div>
    <div className="diagram-result"><FileText aria-hidden="true"/><strong>{en ? "Schematic" : "계통도 생성"}</strong><svg viewBox="0 0 240 92" aria-hidden="true"><path d="M32 16v60M32 32h70v-16M32 62h70v14M102 32h66v30h40"/><rect x="91" y="6" width="22" height="14"/><rect x="91" y="73" width="22" height="14"/><rect x="200" y="53" width="24" height="18"/></svg></div>
    <figcaption>{en ? "Choose the starting point that fits your project." : "프로젝트 상황에 맞는 입력 방식으로 시작."}</figcaption>
  </figure>;
}

export function AutoFixDiagram({ en }: Props) {
  return <figure className="workflow-diagram" aria-label={en ? "Engineer feedback, agent correction, engineer review" : "설계자 피드백, 에이전트 수정, 설계자 검토 흐름"}>
    <ol className="diagram-flow">
<li><span className="diagram-owner"><UserRound aria-hidden="true"/>{en ? "Engineer" : "설계자"}</span><MessageSquare className="diagram-symbol" aria-hidden="true"/><h3>{en ? "Mark the issue" : "문제 구간 표시"}</h3><p>{en ? "Explain what is wrong" : "어떻게 잘못됐는지 전달"}</p></li><li className="diagram-connector" aria-hidden="true"><Arrow/></li>
      <li className="diagram-agent"><span className="diagram-owner"><Workflow aria-hidden="true"/>{en ? "Agent" : "에이전트"}</span><PencilRuler className="diagram-symbol" aria-hidden="true"/><h3>{en ? "Explain & correct" : "근거 설명·수정"}</h3><p>{en ? "Clarify missing information" : "부족한 정보는 질문으로 확인"}</p></li><li className="diagram-connector" aria-hidden="true"><Arrow/></li>
      <li><span className="diagram-owner"><UserRound aria-hidden="true"/>{en ? "Engineer" : "설계자"}</span><ShieldCheck className="diagram-symbol" aria-hidden="true"/><h3>{en ? "Review the result" : "수정 결과 검토"}</h3><p>{en ? "Check the scope and design intent" : "요청 범위와 설계 의도 확인"}</p></li>
    </ol><div className="diagram-return"><CornerUpLeft aria-hidden="true"/><span>{en ? "More feedback needed? Return to the marked issue." : "추가 보완이 필요하면, 피드백을 이어서 전달."}</span></div>
    <figcaption>{en ? "The agent executes corrections. Engineers retain final judgment." : "수정 실행은 에이전트에게, 최종 판단은 설계자에게."}</figcaption>
  </figure>;
}

export function SimulationDiagram({ en }: Props) {
  return <figure className="workflow-diagram simulation-diagram" aria-label={en ? "Draft, simulate, review, revise if needed and simulate again" : "작도, 시뮬레이션, 결과 검토, 필요 시 수정 후 재검증"}>
    <ol className="diagram-flow">
      <li><PencilRuler className="diagram-symbol" aria-hidden="true"/><h3>{en ? "Completed drawing" : "작도 완료"}</h3><p>{en ? "Company design rules" : "회사 설계 규칙 적용"}</p></li><li className="diagram-connector" aria-hidden="true"><Arrow/></li>
      <li className="diagram-agent"><SlidersHorizontal className="diagram-symbol" aria-hidden="true"/><h3>{en ? "Run simulation" : "시뮬레이션 실행"}</h3><p>{en ? "Engine suited to the system" : "대상 시스템에 맞는 엔진"}</p><span className="diagram-example">{en ? "Connected examples" : "연동 사례"}<b>CONTAM / FDS</b></span></li><li className="diagram-connector" aria-hidden="true"><Arrow/></li>
      <li><ScanSearch className="diagram-symbol" aria-hidden="true"/><h3>{en ? "Review results" : "설계 결과 확인"}</h3><p>{en ? "Compare with required criteria" : "요구 기준과 결과값 대조"}</p><span className="diagram-accepted"><FileCheck2 aria-hidden="true"/>{en ? "Meets criteria: proceed" : "기준 충족 시 다음 단계"}</span></li>
    </ol><div className="diagram-return"><CornerUpLeft aria-hidden="true"/><span>{en ? "If revision is needed: adjust the design, then simulate again." : "수정이 필요하면: 설계 조정 후 시뮬레이션으로 재확인."}</span></div>
    <figcaption>{en ? "A configurable workflow, tailored to company needs and engineer review." : "회사별 요구와 설계자 검토에 맞춰 구성할 수 있는 업무 흐름."}</figcaption>
  </figure>;
}

export function BimSyncDiagram({ en }: Props) {
  return <figure className="workflow-diagram bim-sync-diagram" aria-label={en ? "Review a clash, edit the 3D model, update the linked 2D Shop drawing" : "간섭 확인 후 3D 수정, 연결된 2D Shop 도면에 반영"}>
    <div className="bim-sync-control"><UserRound aria-hidden="true"/><span>{en ? "Engineer reviews the clash and chooses the correction" : "간섭을 확인한 설계자가 수정 방향을 판단"}</span><ArrowDown aria-hidden="true"/></div>
    <div className="bim-sync-pair"><div><svg viewBox="0 0 240 120" aria-hidden="true"><path d="M30 80l75-40 72 32-73 40zM30 80V59l75-40 72 32v21M105 19v21M177 51l35-20v21l-35 20"/><path className="diagram-highlight" d="M52 67l53-28 48 21"/></svg><h3>{en ? "Edit the 3D model" : "3D 모델에서 수정"}</h3></div><div className="bim-sync-link"><Arrow/><span>{en ? "Linked update" : "수정 내용 반영"}</span></div><div><svg viewBox="0 0 240 120" aria-hidden="true"><path d="M28 25h185M28 95h185M45 15v90M195 15v90"/><path className="diagram-highlight" d="M30 65h70V40h70v25h40M30 75h80V50h50v25h50"/></svg><h3>{en ? "Updated 2D Shop drawing" : "2D Shop 도면에 반영"}</h3></div></div>
    <figcaption>{en ? "Workflow illustration, not a project drawing. Review both outputs after editing." : "특정 프로젝트가 아닌 작업 개념도. 수정 후 모델과 도면을 함께 검토."}</figcaption>
  </figure>;
}
