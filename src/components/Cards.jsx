import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
export function BusinessCard({item}) {
  return <Reveal className="card-reveal"><article className="business-card">
    <div className="business-card-top"><span className="category-label">{item.category}</span>{item.sample && <span className="sample-tag">بيانات تجريبية</span>}</div>
    {item.image && <img className="business-card-image" src={item.image} alt={item.name} loading="lazy"/>}<div className="business-icon"><Sparkles size={22}/></div>
    <h3>{item.name}</h3><p>{item.description}</p>
    {item.services?.length>0&&<div className="service-tags">{item.services.slice(0,3).map(s=><span key={s}>{s}</span>)}</div>}
    <Link to={`/directory/${item.id}`} className="card-link">تفاصيل النشاط <ArrowLeft size={16}/></Link>
  </article></Reveal>
}
export function PlaceCard({item,featured=false}) {
  return <Reveal className={featured?"place-reveal featured":"place-reveal"}><Link to="/discover" className="place-card">
    <img src={item.image || `${import.meta.env.BASE_URL}images/town-aerial.jpg`} alt={item.title} loading="lazy"/><div className="place-shade"/>
    <div className="place-content"><span className="place-kicker">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><span className="place-action">اكتشف <ArrowLeft size={16}/></span></div>
  </Link></Reveal>
}
export function NewsCard({item}) {
  return <Reveal><article className="news-card"><Link to={`/news/${item.id}`} className="news-image"><img src={item.image || `${import.meta.env.BASE_URL}images/town-aerial.jpg`} alt="" loading="lazy"/>{item.sample && <span className="sample-tag">نموذج</span>}</Link><div className="news-copy"><span className="eyebrow">من مجتمع البلدة</span><h3><Link to={`/news/${item.id}`}>{item.title}</Link></h3><p>{item.excerpt}</p><Link className="card-link" to={`/news/${item.id}`}>اقرأ التفاصيل <ArrowLeft size={16}/></Link></div></article></Reveal>
}