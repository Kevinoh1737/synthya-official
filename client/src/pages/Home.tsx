import { ArrowRight, FileText, Layers3 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AutoFixStory, ContactBlock, EvidenceImage } from "@/components/ProductStory";
import { useSiteLanguage } from "@/lib/site-language";
import { companyContent, products, productMedia } from "@/content/company";

export default function Home() {
  const { language, en, changeLanguage } = useSiteLanguage({ ko: "신티아(Synthya) | SynCAD · SynBIM 설계 업무 자동화", en: "Synthya | SynCAD & SynBIM · Engineering workflow automation" });
  const base = `/${language}/`;
  return <div className="relaunch">
    <a href="#main-content" className="skip-link">{en ? "Skip to content" : "본문으로 바로가기"}</a>
    <Navbar language={language} onLanguageChange={changeLanguage}/>
    <main id="main-content">
      <section className="relaunch-hero site-shell">
        <div className="relaunch-hero-copy"><p className="story-label">SynCAD & SynBIM</p>
          <h1>{en ? <>Delegate the repetition.<br/>{" "}Keep the engineering.</> : <>반복 설계는 에이전트에게.<br/>{" "}설계팀은 더 많은 프로젝트로.</>}</h1>
          <p>{companyContent.responsibility[language]}</p>
          <div className="hero-actions"><a className="button-primary" href="#product">{en ? "Explore the products" : "제품 살펴보기"}<ArrowRight size={18}/></a><a className="text-link" href="#demo-request" data-demo-request>{en ? "Discuss your workflow" : "우리 업무 적용 상담"}<ArrowRight size={18}/></a></div>
        </div>
        <EvidenceImage src={productMedia.cad} alt={en ? "SynCAD project workspace" : "SynCAD 실제 프로젝트 작업 화면"} caption={en ? "SynCAD · actual project workspace" : "SynCAD · 실제 프로젝트 작업 화면"} priority/>
      </section>
      <section id="product" className="story-section story-tint"><div className="site-shell">
        <div className="story-heading"><span className="story-label">{en ? "Products" : "제품"}</span><h2>{en ? "Two products. One purpose." : "두 가지 제품, 하나의 목표."}</h2><p>{en ? "Make repetitive engineering work easier to execute and easier to review." : "반복적인 설계 업무는 더 쉽게 실행하고, 결과는 더 명확하게 검토."}</p></div>
        <div className="product-pair">
          <article id="syncad"><div className="product-pair-copy"><span className="availability">{en ? "Drawing understanding · Rule-based execution" : "도면 판독 · 규칙 기반 실행"}</span><h3>SynCAD</h3><p>{products.syncad[language].summary}</p><ul>{products.syncad[language].features.map(t=><li key={t}>{t}</li>)}</ul><a href={base+"syncad"} className="text-link">{en ? "Explore SynCAD" : "SynCAD 자세히 보기"}<ArrowRight size={18}/></a></div><img src={productMedia.cad} alt={en ? "SynCAD workspace preview" : "SynCAD 작업 화면 미리보기"} loading="lazy"/></article>
          <article id="synbim"><div className="product-pair-copy"><span className="availability">{en ? "2D Shop to 3D" : "2D Shop → 3D"}</span><h3>SynBIM</h3><p>{products.synbim[language].summary}</p><ul>{products.synbim[language].features.map(t=><li key={t}>{t}</li>)}</ul><a href={base+"synbim"} className="text-link">{en ? "Explore SynBIM" : "SynBIM 자세히 보기"}<ArrowRight size={18}/></a></div><img src={productMedia.bimOverview} alt={en ? "SynBIM model filter preview" : "SynBIM 모델 필터 미리보기"} loading="lazy"/></article>
        </div>
      </div></section>
      <section id="technology-in-action" className="story-section"><div className="site-shell">
        <div className="story-heading"><h2>{en ? "Not just a faster CAD command." : "CAD 명령 하나를 빠르게 하는 것, 그 이상."}</h2><p>{en ? "Start with a defined task, connect the execution steps, and make the result reviewable." : "맡길 업무를 정의하고, 실행 과정을 연결하고, 결과를 검토할 수 있는 설계 프로세스."}</p></div>
        <div className="delegation-layout"><div className="delegation-statement"><h3>{en ? "Delegate the repetition. Retain the decisions." : "반복은 맡기고, 판단은 설계자의 손에."}</h3><p>{companyContent.purpose[language]}</p></div><ol className="task-chain">{(en ? [["Inputs and standards","Drawings, calculations and company rules"],["Task execution","Interpret, measure, calculate and draft"],["Review and feedback","Handle exceptions, inspect evidence and corrections"]] : [["자료와 기준","도면·계산서·회사 설계 규칙"],["업무 실행","판독·실측·계산·작도"],["검토와 피드백","예외 판단·근거 확인·수정 결과"]]).map(([h,p])=><li key={h}><div><h3>{h}</h3><p>{p}</p></div><ArrowRight size={20}/></li>)}</ol></div>
      </div></section>
      <AutoFixStory en={en}/>
      <section id="intelligence" className="story-section story-tint"><div className="site-shell">
        <div className="story-heading"><span className="story-label">{en ? "Implementation" : "도입 방법"}</span><h2>{en ? "Start with your company’s workflow." : "우리 회사의 업무에서 시작하는 도입."}</h2><p>{en ? "A shared execution foundation does not replace company expertise. Define the knowledge, permissions and review criteria for each implementation." : "공통 실행 기반이 각 회사의 전문성을 대신하지는 않기에. 고객의 지식, 사용 권한, 검토 기준부터 정하는 도입 과정."}</p></div>
        <div className="knowledge-architecture"><div className="knowledge-top"><div><FileText size={28}/><h3>{en ? "Company knowledge" : "고객의 설계 지식"}</h3><p>{en ? "Drawings, calculations, rules and expert feedback" : "도면·계산서·설계 규칙·전문가 피드백"}</p></div><ArrowRight className="knowledge-arrow"/><div><Layers3 size={28}/><h3>{en ? "A defined agent workflow" : "범위가 명확한 에이전트 업무"}</h3><p>{en ? "Required inputs, evidence and acceptance criteria" : "필요한 입력·판단 근거·결과 확인 기준"}</p></div></div><div className="core-foundation"><strong>{en ? "Shared execution foundation" : "공통 실행 기반"}</strong><span>{en ? "Browser CAD · DWG/DXF · Measurement · Rule-based drafting" : "브라우저 CAD · DWG/DXF · 실측 · 규칙 기반 작도"}</span></div></div>
        <p className="scope-note">{companyContent.knowledgePolicy[language]}</p>
        <div className="onboarding-paths"><article><span className="availability">{en ? "Our focus" : "주요 도입 방식"}</span><h3>{en ? "Structure the knowledge. Validate the workflow." : "지식을 구조화하고, 반복 업무를 검증."}</h3><p>{en ? "Use Omni intelligence to organize project evidence and expert feedback, then validate a focused workflow before expanding." : "Omni를 통해 프로젝트 근거와 전문가 피드백을 구조화. 반복 업무의 규칙과 결과를 검증한 뒤 적용 범위를 확대."}</p></article><article><h3>{en ? "A smaller, document-led pilot" : "작은 범위의 문서 기반 파일럿"}</h3><p>{en ? "A limited starting point where usable documents and rules already exist. Coverage depends on input quality, not a promise of full automation." : "사용 가능한 자료와 규칙이 준비된 경우의 제한적인 시작점. 자료의 완성도가 적용 범위를 결정하며, 전체 자동화를 의미하지 않음."}</p></article></div>
      </div></section>
      <ContactBlock en={en}/>
    </main><Footer language={language}/>
  </div>;
}
