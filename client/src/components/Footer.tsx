import { ArrowUpRight, Mail } from "lucide-react";
import footerLogo from "@/assets/images/synthya-brand-2026-horizontal-reversed.png";
import type { Language } from "@/lib/language";
import { companyContent } from "@/content/company";

export function Footer({ language = "ko" }: { language?: Language }) {
  const isEnglish = language === "en";
  const isCompanyPage = window.location.pathname.includes("/company");
  const homePath = isEnglish ? "/en/" : "/ko/";

  return (
    <footer className="site-footer bg-[#07101f] text-white">
      <div className="site-shell py-12 md:py-16">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 md:flex-row">
          <div>
            <div className={`footer-brand-lockup ${isEnglish ? "brand-wordmark-only" : ""}`} role="img" aria-label={isEnglish ? "Synthya" : "Synthya — AI가 직접 그리는 CAD"}>
              <img
                src={footerLogo}
                alt=""
                className="footer-brand-base"
              />
              <img
                src={footerLogo}
                alt=""
                aria-hidden="true"
                className="footer-brand-reversed-text"
              />
            </div>
            <p className="footer-description mt-5 max-w-md text-slate-300">
              {isEnglish
                ? "SynCAD & SynBIM. Delegate repetitive work. Keep engineering decisions with your team."
                : "SynCAD · SynBIM. 반복 업무는 에이전트에게, 설계의 판단은 설계팀에게."}
            </p>
          </div>
          <div className="footer-links grid grid-cols-2 gap-14">
            <div className="flex flex-col gap-3">
              <p className="font-mono text-sm font-bold tracking-[0.08em] text-slate-300">EXPLORE</p>
              <a href={`${homePath}syncad`} className="text-slate-300 hover:text-white">SynCAD</a>
              <a href={`${homePath}synbim`} className="text-slate-300 hover:text-white">SynBIM</a>
              <a href={`${homePath}#intelligence`} className="text-slate-300 hover:text-white">{isEnglish ? "Implementation" : "도입 방법"}</a>
              <a href={isCompanyPage ? "#vision" : `${homePath}company`} className="text-slate-300 hover:text-white">Company</a>
              <a href="/ko/overview" className="text-slate-300 hover:text-white">{isEnglish ? "Company profile (Korean)" : "회사소개 자료"}</a>
            </div>
            <div className="flex flex-col gap-3">
              <p className="font-mono text-sm font-bold tracking-[0.08em] text-slate-300">CONTACT</p>
              <a href={`mailto:${companyContent.email}`} className="flex items-center gap-2 text-slate-300 hover:text-white">
                <Mail className="h-3.5 w-3.5" /> Email
              </a>
              <a href="#demo-request" data-demo-request className="flex items-center gap-2 text-slate-300 hover:text-white">
                {isEnglish ? "Contact us" : "상담 문의"} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-legal flex flex-col gap-3 pt-6 text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Synthya Inc. All rights reserved.</p>
          <p>{isEnglish ? "Synthya Inc. · South Korea" : "주식회사 신티아(Synthya Inc.) · 대한민국"}</p>
        </div>
      </div>
    </footer>
  );
}
