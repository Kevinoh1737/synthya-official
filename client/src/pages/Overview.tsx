import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Download, Layers3, ScanLine, Workflow, FileText, Ruler, ShieldCheck, UserRound, Mail } from "lucide-react";
import logo from "@/assets/images/synthya-brand-2026-horizontal.png";
import printLogo from "@/assets/images/synthya-brand-2026-horizontal-reversed.png";
import { BimViewComparison, EvidenceImage } from "@/components/ProductStory";
import { AutoFixDiagram, SchematicDiagram, SimulationDiagram } from "@/components/WorkflowDiagrams";
import { companyContent, companyHistory, designOutputs, products, productMedia, workflows } from "@/content/company";
import "@/overview.css";
import "@fontsource-variable/pretendard/dynamic-subset.css";

const chapters = [
  { id: "profile-vision", title: "신티아의 방향" },
  { id: "profile-value", title: "설계팀의 시간" },
  { id: "profile-approach", title: "업무를 맡기는 방식" },
  { id: "profile-intelligence", title: "고객 전용 에이전트" },
  { id: "profile-onboarding", title: "회사 지식의 구조화" },
  { id: "profile-cad", title: "SynCAD 업무 실행" },
  { id: "profile-outputs", title: "설계 산출물" },
  { id: "profile-autofix", title: "Auto Fix" },
  { id: "profile-bim", title: "SynBIM 요소 분리" },
  { id: "profile-clashes", title: "간섭 검토와 수정 연계" },
  { id: "profile-simulation", title: "결과 검증과 분야 확장" },
  { id: "profile-company", title: "신티아 소개와 도입 안내" },
];
const number = (index: number) => String(index + 1).padStart(2, "0");
const chapterGroups = [
  { title: "01–05 · 방향과 도입 기반", start: 0, end: 5 },
  { title: "06–08 · SynCAD 업무 자동화", start: 5, end: 8 },
  { title: "09–11 · 모델 검토와 결과 검증", start: 8, end: 11 },
  { title: "12 · 회사 소개와 상담", start: 11, end: 12 },
];

function Chapter({ index, label, title, lead, note, className = "", children }: { index: number; label: string; title: ReactNode; lead?: string; note: string; className?: string; children: ReactNode }) {
  const chapter = chapters[index];
  return <section id={chapter.id} className={`profile-slide ${className}`} aria-labelledby={`${chapter.id}-title`} tabIndex={-1}>
    <div className="profile-topline"><span>{chapter.title}</span><span>신티아 회사소개 · {number(index)}</span></div>
    <p className="profile-eyebrow">{label}</p>
    <h2 id={`${chapter.id}-title`}>{title}</h2>
    {lead && <p className="profile-lead">{lead}</p>}
    {children}
    <footer className="profile-slide-footer"><span>{note}</span><span>{number(index)} / {chapters.length}</span></footer>
  </section>;
}

export default function Overview() {
  const [active, setActive] = useState(0);
  const [ghost, setGhost] = useState(false);
  const navigate = (index: number) => {
    const chapter = chapters[index];
    if (!chapter) return;
    const target = document.getElementById(chapter.id);
    if (!target) return;
    if (window.location.hash !== `#${chapter.id}`) history.pushState(null, "", `#${chapter.id}`);
    target.scrollIntoView({ behavior: "instant", block: "start" });
    target.focus({ preventScroll: true });
    setActive(index);
  };
  useEffect(() => {
    const oldTitle = document.title;
    const oldLang = document.documentElement.lang;
    document.title = "신티아 | SynCAD · SynBIM 회사소개";
    document.documentElement.lang = "ko";
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(chapters.findIndex(c => c.id === entry.target.id)); });
    }, { rootMargin: "-20% 0px -60% 0px", threshold: 0 });
    chapters.forEach(c => { const el = document.getElementById(c.id); if (el) observer.observe(el); });
    const syncHash = () => {
      const index = chapters.findIndex(c => `#${c.id}` === window.location.hash);
      if (index >= 0) { document.getElementById(chapters[index].id)?.scrollIntoView({ behavior: "instant", block: "start" }); setActive(index); }
    };
    const frame = requestAnimationFrame(syncHash);
    window.addEventListener("popstate", syncHash);
    window.addEventListener("hashchange", syncHash);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); document.title = oldTitle; document.documentElement.lang = oldLang; window.removeEventListener("popstate", syncHash); window.removeEventListener("hashchange", syncHash); };
  }, []);
  return <div className="profile" onClick={event => {
    const link = (event.target as Element).closest('a[href^="#"]');
    const index = chapters.findIndex(c => `#${c.id}` === link?.getAttribute("href"));
    if (index < 0) return;
    event.preventDefault(); event.stopPropagation(); navigate(index);
  }}>
    <a className="skip-link" href="#profile-vision">소개자료 본문으로</a>
    <header className="profile-toolbar">
      <a href="/ko/" aria-label="신티아 홈페이지"><img src={logo} alt="SYNTHYA 신티아" width={170}/></a>
      <nav aria-label="소개자료 목차"><label htmlFor="profile-chapter">목차</label><select id="profile-chapter" value={active} onChange={event => navigate(Number(event.target.value))}>{chapterGroups.map(group => <optgroup key={group.start} label={group.title}>{chapters.slice(group.start, group.end).map((c, offset) => <option key={c.id} value={group.start + offset}>{number(group.start + offset)} · {c.title}</option>)}</optgroup>)}</select><span className="profile-total">{chapters.length}개 장</span></nav>
      <div className="profile-toolbar-actions">
        <a className="profile-download" href="/downloads/synthya-company-profile-ko.pdf" download="신티아_회사소개_SynCAD_SynBIM.pdf" aria-label="회사소개 PDF 다운로드 (한국어 12페이지)"><Download size={18} aria-hidden="true"/><span>PDF 다운로드</span></a>
      </div>
    </header>
    <main>
      <section id="profile-vision" className="profile-slide profile-cover" aria-labelledby="profile-title" tabIndex={-1}>
        <div className="profile-topline"><span><img className="profile-print-brand" src={printLogo} alt="SYNTHYA"/>신티아 회사소개</span><span>설계 업무 자동화 / 2026</span></div>
        <div className="profile-cover-layout"><div>
          <p className="profile-eyebrow">설계자를 위한 AI 에이전트</p>
          <h1 id="profile-title">반복 설계는<br/><em>에이전트에게.</em><br/>판단은 설계자에게.</h1>
          <p className="profile-lead">{companyContent.purpose.ko}</p>
        </div><div className="profile-products">
          <article><div className="profile-product-icon"><ScanLine size={26}/><span>01 / 설계 업무 실행</span></div><h2>{products.syncad.name}</h2><p>{products.syncad.ko.summary}</p><div className="profile-product-tags">도면 판독 <span>→</span> 규칙 적용 <span>→</span> 산출물</div></article>
          <article><div className="profile-product-icon"><Layers3 size={26}/><span>02 / 모델 기반 검토</span></div><h2>{products.synbim.name}</h2><p>{products.synbim.ko.summary}</p><div className="profile-product-tags">2D → 3D <span>·</span> 요소 분리 <span>·</span> 수정 연계</div></article>
        </div></div>
        <footer className="profile-slide-footer"><span>공통 기술 위에, 각 회사의 설계 전문성.</span><span>01 / {chapters.length}</span></footer>
      </section>

      <Chapter index={1} label="설계팀의 시간을 바꾸는 자동화" title={<>반복 작업을 줄이고,<br/><em>전문가의 판단에 더 많은 시간을.</em></>} note={companyContent.responsibility.ko}>
        <div className="profile-value-grid"><article><span className="profile-column-label">에이전트에게 맡길 반복 업무</span><ul>{[[ScanLine,"도면과 자료의 반복 판독"],[Ruler,"같은 기준의 실측·계산"],[Workflow,"정해진 규칙에 따른 작도"],[FileText,"산출물과 수정 내용 갱신"]].map(([Icon, text]) => { const Glyph = Icon as typeof ScanLine; return <li key={String(text)}><Glyph size={22}/>{String(text)}</li>; })}</ul></article><div className="profile-value-arrow"><ArrowRight/><span>업무 여력 확보</span></div><article className="profile-value-human"><span className="profile-column-label">설계자가 집중할 전문 업무</span><ul>{["프로젝트 조건과 설계 기준 결정", "대안 비교와 예외 상황 판단", "결과의 적합성과 품질 검토", "더 많은 프로젝트와 고객 대응"].map(x=><li key={x}><UserRound size={22}/>{x}</li>)}</ul></article></div>
      </Chapter>

      <Chapter index={2} label="기능 하나가 아닌, 연결된 업무" title={<>CAD에 명령하는 것을 넘어,<br/><em>설계 프로세스를 맡기는 방식.</em></>} note="특정 경쟁 제품의 기능을 단정하는 비교가 아닌, 신티아의 제품 설계 방향.">
        <div className="profile-approach-grid"><aside><span className="profile-column-label">도구 중심의 작업 단위</span><h3>명령 → 결과</h3><p>각 도구의 실행과 단계 간 연결을 사용자가 직접 관리.</p><div className="profile-command"><span>작도 명령</span><ArrowRight/><span>도형 생성</span></div></aside><article><span className="profile-column-label">신티아가 지향하는 작업 단위</span><h3>목표 → 업무 수행 → 검토</h3><ol className="profile-task-ladder">{[["입력 이해","기존 도면·계산서·프로젝트 조건"],["회사 규칙 적용","제품 기준·계산 방식·예외 조건"],["작업 실행","판독·실측·계산·작도 연결"],["근거와 결과 검토","설계자의 판단·피드백·수정"]].map(([h,p],i)=><li key={h}><span>{number(i)}</span><div><strong>{h}</strong><p>{p}</p></div></li>)}</ol></article></div>
      </Chapter>

      <Chapter index={3} label="같은 기반, 서로 다른 설계 지식" title={<>기술은 함께 발전하고,<br/><em>설계 노하우는 회사 안에.</em></>} note="고객사 A·B·C는 구조 설명용 예시" className="profile-architecture">
        <div className="profile-architecture-grid">
          <div className="profile-agent-system"><div className="profile-agents">{["A", "B", "C"].map(letter => <article key={letter}><span>고객사 {letter}</span><h3>전용 에이전트</h3><p>자사 제품 · 자사 규칙<br/>자사 프로젝트 지식</p><div><Check size={15}/>타사에 공유되지 않는 지식</div></article>)}</div><div className="profile-isolation"><span/>고객별 지식과 작업 기준은 각각 분리<span/></div><div className="profile-skills"><span>공통 설계 스킬</span><div>{["판독", "실측", "계산", "작도", "검토·수정"].map(x=><strong key={x}>{x}</strong>)}</div></div><div className="profile-core"><Layers3 size={24}/><div><h3>Synthya Core</h3><p>CAD 실행 기반 · 도면 데이터 처리 · 에이전트 작업 환경</p></div></div></div>
        </div><p className="profile-scope">{companyContent.knowledgePolicy.ko}</p>
      </Chapter>

      <Chapter index={4} label="Omni · 회사 지식을 실행 가능한 기준으로" title={<>자료를 넣는 것에서 끝나지 않고,<br/><em>우리 회사의 규칙으로 정리.</em></>} note="대표 프로젝트 결과와 비교해 규칙을 검증하고, 적용 가능한 업무부터 확대.">
        <div className="profile-omni"><div className="profile-source-stack"><span className="profile-column-label">회사 안에 축적된 자료</span>{["프로젝트 도면·계산서", "제품 사양·부품 자료", "설계 기준·업무 지침", "전문가의 경험·예외 판단"].map(x=><div key={x}><FileText size={20}/>{x}</div>)}</div><ArrowRight className="profile-omni-arrow"/><div className="profile-rule-engine"><Workflow size={34}/><h3>Omni Intelligence</h3><p>자료 속 조건과 근거 연결<br/>규칙 후보와 예외 정리</p><span>출처와 판단 기준을 함께 관리</span></div><ArrowRight className="profile-omni-arrow"/><div className="profile-rule-review"><ShieldCheck size={32}/><h3>실무자 검토</h3><p>누락·충돌·암묵지 보완</p><div><Check size={18}/><strong>검증된 에이전트 업무</strong></div></div></div>
      </Chapter>

      <Chapter index={5} label="SynCAD · 기존 도면에서 시작하는 자동화" title={products.syncad.ko.title} lead={products.syncad.ko.description} note="실제 제품 화면 · 제연설계 적용 사례. 새로운 분야에는 고객별 구성·개발·검증 필요.">
        <div className="profile-cad-layout"><EvidenceImage src={productMedia.cad} alt="SynCAD 실제 다크모드 작업 화면" caption="복잡한 기존 도면 위에서 규칙 기반 설계 실행"/><div className="profile-cad-steps">{[["판독","작성자마다 다른 표기와 주변 관계 파악"],["실측","CAD 좌표와 형상으로 필요한 값 확인"],["계산","회사 기준과 계산서에 측정값 연결"],["작도","규칙에 따른 형상 생성과 결과 검토"]].map(([h,p],i)=><div key={h}><span>{number(i)}</span><h3>{h}</h3><p>{p}</p></div>)}</div></div>
      </Chapter>

      <Chapter index={6} label="SynCAD · 하나의 업무에서 이어지는 산출물" title={<>설계 도면에서 계산서,<br/><em>계통도와 ISO 도면까지.</em></>} note="입력 정보와 합의된 업무 범위에 맞춰 생성. 최종 산출물은 설계자가 검토.">
        <div className="profile-outputs-layout">
          <div className="profile-output-grid">{designOutputs.ko.map(([h,p],i)=><article key={h}><span>{number(i)}</span><h3>{h}</h3><p>{p}</p></article>)}</div>
          <div className="profile-schematic"><h3>계통도를 만드는 두 가지 시작점</h3><SchematicDiagram en={false}/></div>
        </div>
        <p className="profile-scope">편집 가능한 레이어 · DXF로 후속 업무에 활용.</p>
      </Chapter>

      <Chapter index={7} label="Human-in-the-loop · 설명 가능한 수정" title={workflows.autoFix.ko.title} note={workflows.autoFix.ko.scope}>
        <div className="profile-diagram"><AutoFixDiagram en={false}/></div>
      </Chapter>

      <Chapter index={8} label="복잡함을 덜어내는 검토 방식" title={<>같은 도면.<br/><em>필요한 계통만 선명하게.</em></>} lead={products.synbim.ko.description} note="같은 위치·각도·배율의 실제 캡처 · 프로젝트 전체 배치 비공개" className="profile-bim">
        <div className="profile-comparison"><article><h3><span>01</span>전체 계통 표시<ArrowRight size={20}/></h3><EvidenceImage src={productMedia.bimAll} alt="전체 계통 선택 상태와 동일 구간의 근접 도면" caption="여러 계통이 함께 표시된 작은 구간"/></article><article><h3><span>02</span>SP 계통만 선택<Check size={20}/></h3><EvidenceImage src={productMedia.bimSP} alt="SP만 선택된 필터와 동일 구간의 근접 도면" caption="주변 계통을 숨기고 SP의 연결 경로에 집중"/></article></div>
        <div className="profile-review-flow"><div><span>선택</span><p>MEP 계통·IFC 유형별 분리</p></div><ArrowRight/><div><span>확인</span><p>연결 경로와 끊긴 구간 검토</p></div><ArrowRight/><div><span>대조</span><p>간섭 위치를 2D·3D에서 확인</p></div></div>
      </Chapter>

      <Chapter index={9} label="SynBIM · 목록에서 위치로, 검토에서 수정으로" title={<>찾아낸 간섭을,<br/><em>2D와 3D에서 같은 위치로.</em></>} note="실제 캡처의 건수·처리 시간은 해당 샘플 값. 아래 수정 연계는 업무 흐름 설명.">
        <div className="profile-clash-grid"><article className="profile-clash-list"><h3><span>01</span>간섭 목록</h3><EvidenceImage src={productMedia.clashList} alt="SynBIM 샘플 간섭 목록과 합계" caption="샘플 총 737건 · 선택 사례 #13"/></article><article><h3><span>02</span>2D 위치 대조</h3><EvidenceImage src={productMedia.clash2d} alt="간섭 사례 13의 2D 위치 확대" caption="도면에서 선택한 요소의 위치 확인"/></article><article><h3><span>03</span>3D 형상 확인</h3><BimViewComparison en={false} ghost={ghost} setGhost={setGhost}/></article></div>
        <div className="profile-sync-flow" role="group" aria-label={workflows.bimFix.ko}><span>사전 설계 규칙</span><ArrowRight aria-hidden="true"/><strong>Auto Fix · 3D 수정</strong><ArrowRight aria-hidden="true"/><span>2D Shop 반영</span><ArrowRight aria-hidden="true"/><span>설계자 검토</span></div>
      </Chapter>

      <Chapter index={10} label="시스템별 검증 도구와 연결" title={workflows.simulation.ko.title} note={workflows.simulation.ko.scope}>
        <div className="profile-diagram"><SimulationDiagram en={false}/></div>
      </Chapter>

      <Chapter index={11} label="모델에서 실행까지, AI 네이티브 개발팀" title={<>우리 회사에서 반복되는 업무,<br/><em>그 한 가지부터 시작.</em></>} note="주식회사 신티아 · Synthya Inc. · 대한민국">
        <div className="profile-company-layout"><div><span className="profile-column-label">신티아가 쌓아온 경험</span><ol className="profile-timeline">{companyHistory.ko.map(([year,title])=><li key={year}><span>{year}</span><h3>{title}</h3></li>)}</ol><a className="profile-history-link" href="/ko/company">회사 소개 자세히 보기<ArrowRight size={16}/></a></div><aside><span className="profile-column-label">도입을 위해 준비할 세 가지</span><ol className="profile-start-list"><li><span>01</span><strong>대표 도면과 계산서</strong></li><li><span>02</span><strong>업무 기준과 기대 산출물</strong></li><li><span>03</span><strong>실무 검토 담당자</strong></li></ol><div className="profile-start-sequence">범위 합의 <ArrowRight size={15}/> 자료 검증 <ArrowRight size={15}/> 적용 확대</div></aside></div>
        <div className="profile-contact"><div><strong>가장 먼저 맡기고 싶은 설계 업무는?</strong><a href={`mailto:${companyContent.email}`}><Mail size={18}/>{companyContent.email}</a></div><a className="profile-contact-link" href="/ko/#contact">도입 상담 안내<ArrowRight size={20}/></a></div>
      </Chapter>
    </main>
    <footer className="profile-controls"><span>신티아 회사소개 · 한국어</span><div><button onClick={() => navigate(active - 1)} disabled={active === 0} aria-label="이전 장"><ChevronLeft size={20}/></button><span aria-live="polite">{number(active)} / {chapters.length}</span><button onClick={() => navigate(active + 1)} disabled={active === chapters.length - 1} aria-label="다음 장"><ChevronRight size={20}/></button></div><a href="/ko/">홈페이지<ArrowRight size={16}/></a></footer>
  </div>;
}
