import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BimStory, CadStory, ContactBlock } from "@/components/ProductStory";
import { useSiteLanguage } from "@/lib/site-language";
import { products } from "@/content/company";
export default function Product({ product }: { product: "syncad" | "synbim" }) {
  const cad = product === "syncad";
  const name = products[product].name;
  const { language, en, changeLanguage } = useSiteLanguage({ ko: `${name} | 신티아(Synthya)`, en: `${name} | Synthya` });
  const copy = products[product][language];
  return <div className="relaunch"><a href="#main-content" className="skip-link">{en ? "Skip to content" : "본문으로 바로가기"}</a><Navbar language={language} onLanguageChange={changeLanguage}/><main id="main-content">
    <section className="product-intro site-shell"><p className="product-name">{name}</p><h1>{copy.title}</h1><p>{copy.description}</p><a className="button-primary" href={cad ? "#drawing-understanding" : "#model-filter"}>{en ? "Explore the workflow" : "작업 흐름 보기"}<ArrowRight size={18}/></a></section>
    {cad ? <CadStory en={en}/> : <BimStory en={en}/>}<ContactBlock en={en}/></main><Footer language={language}/></div>;
}
