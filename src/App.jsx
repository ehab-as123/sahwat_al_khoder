
import { useMemo, useState, useEffect } from "react";
import { Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpLeft,
  Search,
  Leaf,
  Landmark,
  Users,
  BookOpen,
  Check,
  Copy,
  ChevronRight,
  ChevronLeft,
  X,
  MapPin,
  Phone,
  MessageCircle,
  Instagram,
  Facebook,
  Mail,
  Send
} from "lucide-react";

import SiteLayout from "./components/SiteLayout";
import Reveal from "./components/Reveal";
import { BusinessCard, PlaceCard, NewsCard } from "./components/Cards";
import { categories } from "./data/content";
import { SiteDataProvider, useSiteData } from "./context/SiteDataContext";
import Admin from "./pages/Admin";
import "./styles.css";

const townImage = `${import.meta.env.BASE_URL}images/town-aerial.jpg`;
const landmarkImage = `${import.meta.env.BASE_URL}images/hilltop-landmark.jpg`;

function openWhatsApp(message) {
  const url = `https://wa.me/963951520789?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function SectionHeading({
  eyebrow,
  title,
  description,
  link,
  linkText = "استكشف المزيد"
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>

      {link && (
        <Link to={link} className="text-link">
          {linkText}
          <ArrowLeft size={17} />
        </Link>
      )}
    </div>
  );
}

function PageHero({
  eyebrow,
  title,
  description,
  image = townImage
}) {
  return (
    <section
      className="page-hero"
      style={{ "--page-image": `url("${image}")` }}
    >
      <div className="page-hero-overlay" />

      <div className="wrap page-hero-content">
        <span className="eyebrow light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

function Home() {
  const { businesses, places, articles } = useSiteData();
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-image">
          <img
            src={townImage}
            alt="مشهد بانورامي حقيقي لبلدة سهوة الخضر"
            fetchPriority="high"
          />
        </div>

        <div className="hero-overlay" />

        <div className="hero-ornament" aria-hidden="true">
          <span>سهوة الخضر</span>
          <i />
        </div>

        <div className="wrap hero-content">
          <div className="hero-intro reveal is-visible">
            <span className="hero-kicker">
              <span /> بوابة البلدة المجتمعية
            </span>

            <h1>
              سهوة الخضر،
              <br />
              <em>حكاية أرض وأهل</em>
            </h1>

            <p>
              مساحة رقمية تجمع أبناء البلدة، وتعرّف بمكانها وأنشطتها المحلية،
              وتوثّق قصصها بمشاركة أهلها.
            </p>

            <div className="hero-actions">
              <Link to="/discover" className="btn btn-light">
                اكتشف البلدة <ArrowLeft size={18} />
              </Link>

              <Link to="/directory" className="btn btn-outline-light">
                دليل الأنشطة
              </Link>
            </div>
          </div>

          <div className="hero-foot">
            <span>من قلب البلدة إلى كل مكان</span>
            <span className="scroll-cue">
              <i /> مرّر للاستكشاف
            </span>
          </div>
        </div>
      </section>

      <section className="intro-section wrap">
        <Reveal>
          <div className="intro-image-wrap">
            <img
              src={landmarkImage}
              alt="المعلم على التلة الصخرية وإطلالة على السهول"
              loading="lazy"
            />
            <span className="image-caption">مشهد من محيط البلدة</span>
          </div>
        </Reveal>

        <Reveal>
          <div className="intro-copy">
            <span className="eyebrow">حكاية المكان</span>

            <h2>
              أرضٌ يعرفها أهلها،
              <br />
              <em>وتستحق أن يعرفها الجميع.</em>
            </h2>

            <p>
              هذه المنصة بداية لتوثيق سهوة الخضر كما يرويها أبناؤها؛ من
              مشاهدها الطبيعية إلى أنشطتها المحلية وقصص أهلها. نضيف المحتوى
              الحقيقي بالتعاون مع المجتمع، ونحرص على أن تبقى المعلومات دقيقة.
            </p>

            <Link to="/about" className="text-link">
              تعرّف على البلدة <ArrowLeft size={17} />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="directory-preview section-band">
        <div className="wrap">
          <SectionHeading
            eyebrow="الدليل المحلي"
            title="أهل البلدة… وأعمالهم"
            description="دليل يساعد السكان على الوصول إلى الخدمات والأنشطة المحلية في سهوة الخضر."
            link="/directory"
            linkText="تصفح الدليل"
          />

          <div className="business-grid">
            {businesses.slice(0, 3).map(item => (
              <BusinessCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="discover-preview wrap">
        <SectionHeading
          eyebrow="استكشف المكان"
          title="تفاصيل من أرضنا"
          description="صور ومداخل للتعريف بالطبيعة والمعالم المحلية، بانتظار مساهمات موثّقة من الأهالي."
          link="/discover"
        />

        <div className="places-grid">
          {places.slice(0, 3).map((item, i) => (
            <PlaceCard key={item.id} item={item} featured={i === 0} />
          ))}
        </div>
      </section>

      <section className="community-section">
        <div className="wrap community-inner">
          <Reveal>
            <div className="community-symbol">
              <Leaf size={30} />
            </div>

            <span className="eyebrow light">ذاكرة ومشاركة</span>

            <h2>
              البلدة تُروى
              <br />
              <em>بأصوات أهلها.</em>
            </h2>

            <p>
              صورة قديمة، معلومة موثوقة، قصة من الحياة اليومية، أو نشاط محلي—
              كل مشاركة صغيرة تساعد على بناء صورة أصدق وأغنى عن سهوة الخضر.
            </p>

            <Link to="/contact" className="btn btn-light">
              ساهم في محتوى البلدة <ArrowLeft size={18} />
            </Link>
          </Reveal>

          <div className="community-image">
            <img
              src={landmarkImage}
              alt="التلة الصخرية والسهول المحيطة"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="news-preview wrap">
        <SectionHeading
          eyebrow="قصص ومجتمع"
          title="مساحة لأخبار البلدة"
          description="نماذج تحريرية توضّح شكل الأخبار. لا تمثل أحداثاً حقيقية حالياً."
          link="/news"
          linkText="عرض الأخبار"
        />

        <div className="news-grid">
          {articles.map(item => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <JoinBanner />
    </>
  );
}

function JoinBanner() {
  return (
    <section className="join-banner wrap">
      <div>
        <span className="eyebrow light">لأصحاب الأعمال والخدمات</span>

        <h2>
          نشاطك جزء من
          <br />
          <em>حكاية البلدة.</em>
        </h2>

        <p>
          أضف نشاطك إلى الدليل المجتمعي وساعد أهل البلدة على العثور على خدماتك.
        </p>
      </div>

      <Link to="/add-business" className="btn btn-light">
        أضف نشاطك <ArrowLeft size={18} />
      </Link>
    </section>
  );
}

function About() {
  return (
    <>
      <PageHero
        eyebrow="عن البلدة"
        title="سهوة الخضر، كما يرويها أهلها"
        description="مساحة للتعريف بالهوية المحلية والطبيعة والحياة اليومية، بالمعلومات التي يشاركها أبناء البلدة."
        image={landmarkImage}
      />

      <section className="wrap article-layout">
        <div className="article-side">
          <span className="eyebrow">من نحن</span>
          <p>منصة مجتمعية مفتوحة للتوثيق والمشاركة.</p>
        </div>

        <div className="article-main">
          <h2>مكان يجمع الأرض والناس</h2>

          <p>
            سهوة الخضر بلدة ريفية ترتبط حكايتها بأرضها وأهلها. يهدف هذا
            الموقع إلى تقديم نافذة رقمية للبلدة، تجمع التعريف بالمكان ودليل
            الأنشطة المحلية والمحتوى المجتمعي.
          </p>

          <p>
            نعتمد على مساهمات الأهالي والمعلومات التي يمكن التحقق منها. لا
            نضيف تفاصيل تاريخية أو روايات محلية غير موثقة، ونرحب بتصحيح
            المحتوى وتطويره.
          </p>

          <div className="article-photo-grid">
            <img src={townImage} alt="منظر بانورامي للبلدة" loading="lazy" />
            <img
              src={landmarkImage}
              alt="معلم على تلة صخرية"
              loading="lazy"
            />
          </div>

          <h2>هوية تتشكل بالمشاركة</h2>

          <p>
            تُخصص هذه الصفحة لتوثيق العادات والمناسبات واللهجة والعمارة
            والمواسم كما يصفها أهل البلدة، خطوة بخطوة، مع حفظ دقة المعلومات
            واحترام ذاكرة المجتمع.
          </p>

          <div className="note-panel">
            <BookOpen />

            <div>
              <strong>ساعدنا في توثيق البلدة</strong>

              <p>
                إذا كانت لديك معلومات مؤكدة أو صور أصلية، يسعدنا استقبال
                مساهمتك.
              </p>

              <Link to="/contact" className="text-link">
                تواصل معنا <ArrowLeft size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <JoinBanner />
    </>
  );
}

function Directory() {
  const { businesses } = useSiteData();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");

  const filtered = useMemo(
    () =>
      businesses.filter(
        b =>
          (category === "الكل" || b.category === category) &&
          `${b.name} ${b.category} ${b.description}`
            .toLowerCase()
            .includes(query.toLowerCase().trim())
      ),
    [query, category]
  );

  return (
    <>
      <PageHero
        eyebrow="دليل البلدة"
        title="أنشطة وخدمات محلية"
        description="ابحث عن نشاط أو خدمة محلية في سهوة الخضر."
      />

      <section className="wrap directory-page">
        <div className="directory-tools">
          <label className="search-field">
            <Search size={19} />

            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="ابحث عن نشاط أو خدمة…"
              aria-label="البحث عن نشاط"
            />
          </label>

          <div
            className="category-filter"
            role="group"
            aria-label="تصفية حسب الفئة"
          >
            {categories.map(c => (
              <button
                key={c}
                className={category === c ? "filter-chip selected" : "filter-chip"}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <p className="results-count">
            يعرض {filtered.length} من {businesses.length} نشاطاً
          </p>
        </div>

        {filtered.length ? (
          <div className="business-grid">
            {filtered.map(item => (
              <BusinessCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={28} />
            <h2>لم نعثر على نتائج</h2>
            <p>جرّب كلمة بحث أخرى أو غيّر الفئة.</p>

            <button
              className="btn btn-green"
              onClick={() => {
                setQuery("");
                setCategory("الكل");
              }}
            >
              مسح التصفية
            </button>
          </div>
        )}
      </section>

      <JoinBanner />
    </>
  );
}

function BusinessDetail() {
  const { businesses } = useSiteData();
  const { id } = useParams();
  const item = businesses.find(b => b.id === id);

  if (!item) return <NotFound />;

  return (
    <>
      <PageHero
        eyebrow={item.category}
        title={item.name}
        description={item.description}
        image={item.image || townImage}
      />

      <section className="wrap business-detail">
        {item.sample && <span className="sample-tag large">إدراج توضيحي — ليس نشاطاً حقيقياً</span>}

        <p className="detail-description">{item.description}</p>

        {item.services?.length > 0 && (
          <>
            <h2>الخدمات</h2>

            <div className="service-tags large">
              {item.services.map(s => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </>
        )}

        <div className="note-panel">
          <MapPin />

          <div>
            <strong>معلومات التواصل غير متوفرة</strong>

            <p>
              هذا المثال لا يتضمن عنواناً أو رقم هاتف حقيقياً. سيتم عرض بيانات
              التواصل فقط بعد تقديمها والتحقق منها.
            </p>
          </div>
        </div>

        <Link to="/directory" className="text-link back-link">
          <ArrowRightIcon /> العودة إلى الدليل
        </Link>
      </section>
    </>
  );
}

function ArrowRightIcon() {
  return <ArrowLeft size={16} />;
}

function Discover() {
  const { places } = useSiteData();
  const [filter, setFilter] = useState("الكل");

  const opts = ["الكل", ...new Set(places.map(p => p.category))];

  const list = places.filter(
    p => filter === "الكل" || p.category === filter
  );

  return (
    <>
      <PageHero
        eyebrow="اكتشف البلدة"
        title="أماكن ومشاهد من سهوة الخضر"
        description="معرض بصري للتعريف بالمكان. بعض التفاصيل الوصفية ما تزال بحاجة إلى توثيق من أبناء البلدة."
        image={landmarkImage}
      />

      <section className="wrap discover-page">
        <div className="category-filter">
          {opts.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={filter === c ? "filter-chip selected" : "filter-chip"}
              aria-pressed={filter === c}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="places-grid">
          {list.map((item, i) => (
            <PlaceCard key={item.id} item={item} featured={i === 0} />
          ))}
        </div>

        <div className="note-panel">
          <Landmark />

          <div>
            <strong>هل تعرف مكاناً يستحق الإضافة؟</strong>

            <p>
              شاركنا اسمه وصورة ومعلومات مؤكدة عنه لنضيفه إلى دليل الأماكن.
            </p>

            <Link to="/contact" className="text-link">
              إرسال مساهمة <ArrowLeft size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function News() {
  const { articles } = useSiteData();
  return (
    <>
      <PageHero
        eyebrow="أخبار ومجتمع"
        title="قصص ومساحات من البلدة"
        description="تابع الأخبار والمبادرات والقصص التي يجري توثيقها من أبناء البلدة."
      />

      <section className="wrap news-page">
        <div className="news-grid">
          {articles.map(item => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </>
  );
}

function NewsDetail() {
  const { articles } = useSiteData();
  const { id } = useParams();
  const article = articles.find(a => a.id === id);

  if (!article) return <NotFound />;

  return (
    <>
      <PageHero
        eyebrow="أخبار ومجتمع"
        title={article.title}
        description={article.excerpt}
        image={article.image}
      />

      <article className="wrap news-detail">
        {article.sample && <span className="sample-tag large">محتوى تجريبي</span>}

        {article.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        <Link to="/news" className="text-link">
          العودة إلى الأخبار <ArrowLeft size={16} />
        </Link>
      </article>
    </>
  );
}

function AddBusiness() {
  const [form, setForm] = useState({
    name: "",
    category: categories[1],
    description: "",
    contact: "",
    area: ""
  });

  const [copied, setCopied] = useState(false);

  const draft = `طلب إضافة نشاط إلى دليل سهوة الخضر
الاسم: ${form.name}
الفئة: ${form.category}
الوصف: ${form.description}
منطقة/عنوان: ${form.area}
وسيلة التواصل: ${form.contact}`;

  const submit = e => {
    e.preventDefault();
    setCopied(false);

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(draft)
        .then(() => setCopied(true))
        .catch(() => setCopied(false));
    } else {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="شارك في الدليل"
        title="أضف نشاطك إلى دليل البلدة"
        description="نعمل على تعريف أهل البلدة بالأنشطة والخدمات المحلية. املأ المعلومات ثم أرسل طلبك مباشرة عبر واتساب."
      />

      <section className="wrap add-page">
        <div className="add-benefits">
          <span className="eyebrow">مشاركة مجتمعية</span>

          <h2>
            اجعل نشاطك
            <br />
            <em>جزءاً من الدليل.</em>
          </h2>

          <p>
            تُراجع المعلومات قبل نشرها، ولا يتم عرض أي بيانات شخصية دون موافقة
            صاحب النشاط.
          </p>

          <ul>
            <li><Check /> بيانات واضحة وقابلة للتحديث</li>
            <li><Check /> إدراج الأنشطة المحلية</li>
            <li><Check /> توثيق بموافقة صاحب النشاط</li>
          </ul>
        </div>

        <form className="submission-form" onSubmit={submit}>
          <h3>معلومات النشاط</h3>

          <label>
            اسم النشاط
            <input
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="اسم المحل أو الخدمة"
            />
          </label>

          <label>
            الفئة
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            >
              {categories.filter(c => c !== "الكل").map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>

          <label>
            وصف مختصر
            <textarea
              required
              rows="4"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="ما الخدمات التي يقدمها النشاط؟"
            />
          </label>

          <label>
            المنطقة أو العنوان (اختياري)
            <input
              value={form.area}
              onChange={e => setForm({ ...form, area: e.target.value })}
              placeholder="وصف تقريبي للموقع"
            />
          </label>

          <label>
            وسيلة تواصل (اختياري)
            <input
              value={form.contact}
              onChange={e => setForm({ ...form, contact: e.target.value })}
              placeholder="رقم أو رابط، بإذن صاحب النشاط"
            />
          </label>

          <button className="btn btn-green" type="submit">
            <Copy size={17} /> نسخ طلب الإضافة
          </button>

          <button
            className="btn btn-green"
            type="button"
            onClick={() => openWhatsApp(draft)}
          >
            <MessageCircle size={17} /> إرسال الطلب عبر واتساب
          </button>

          {copied && (
            <p className="form-feedback" role="status">
              تم نسخ الطلب.
            </p>
          )}

          <p className="form-note">
            يمكنك إرسال الطلب مباشرة عبر واتساب. لن يتم نشر النشاط قبل مراجعة
            المعلومات.
          </p>
        </form>
      </section>
    </>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "اقتراح لتحسين الموقع",
    message: ""
  });

  const [copied, setCopied] = useState(false);

  const draft = `رسالة إلى إدارة موقع سهوة الخضر
الاسم: ${form.name}
البريد الإلكتروني: ${form.email || "غير مذكور"}
نوع الرسالة: ${form.topic}
الرسالة: ${form.message}`;

  const submit = e => {
    e.preventDefault();
    setCopied(false);

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(draft)
        .then(() => setCopied(true))
        .catch(() => setCopied(false));
    }
  };

  return (
    <>
      <PageHero
        eyebrow="تواصل ومساهمة"
        title="تواصل معنا"
        description="هذا الموقع مساحة مجتمعية لسهوة الخضر وأهلها. نرحب باقتراحاتك، ومعلوماتك الموثوقة، وصورك التي تملك حق مشاركتها."
        image={landmarkImage}
      />

      <section className="wrap contact-page contact-page-premium">
        <div className="contact-intro">
          <span className="eyebrow">باب المشاركة مفتوح</span>

          <h2>
            كل مساهمة صغيرة،
            <br />
            <em>تصنع فرقاً في حكاية البلدة.</em>
          </h2>

          <p>
            ساعدنا على جعل الدليل أكثر دقة وفائدة. يمكنك التواصل بشأن محتوى
            البلدة، أو اقتراح تطوير، أو إضافة نشاط محلي أو تحديث بياناته.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <span className="contact-icon">
                <MessageCircle />
              </span>

              <div>
                <strong>إضافة نشاط أو تحديث بيانات</strong>

                <p>
                  انتقل إلى صفحة إضافة نشاط لتجهيز المعلومات اللازمة.
                </p>

                <Link to="/add-business" className="text-link">
                  صفحة إضافة النشاط <ArrowLeft size={16} />
                </Link>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="contact-icon">
                <BookOpen />
              </span>

              <div>
                <strong>تصحيح معلومة أو مشاركة محتوى</strong>

                <p>
                  نرحب بالمعلومات الموثقة والصور الأصلية والمقترحات.
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="contact-icon">
                <MessageCircle />
              </span>

              <div>
                <strong>تواصل مباشر عبر واتساب</strong>

                <p>يمكنك مراسلة مشرف الموقع مباشرة.</p>

                <button
                  type="button"
                  className="btn btn-green"
                  onClick={() =>
                    openWhatsApp(
                      "السلام عليكم، أريد التواصل مع إدارة موقع سهوة الخضر."
                    )
                  }
                >
                  <MessageCircle size={17} />
                  مراسلتنا عبر واتساب
                </button>
              </div>
            </div>
          </div>
        </div>

        <form className="submission-form contact-form" onSubmit={submit}>
          <span className="eyebrow">نموذج الرسالة</span>

          <h3>أرسل اقتراحك</h3>

          <label>
            الاسم
            <input
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="كيف نناديك؟"
              autoComplete="name"
            />
          </label>

          <label>
            البريد الإلكتروني
            <span className="optional-label">اختياري</span>

            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="name@example.com"
              autoComplete="email"
              dir="ltr"
            />
          </label>

          <label>
            نوع الرسالة
            <select
              value={form.topic}
              onChange={e => setForm({ ...form, topic: e.target.value })}
            >
              <option>اقتراح لتحسين الموقع</option>
              <option>تصحيح معلومة</option>
              <option>مشاركة صورة أو قصة</option>
              <option>إضافة نشاط أو تحديثه</option>
              <option>استفسار عام</option>
            </select>
          </label>

          <label>
            نص الرسالة
            <textarea
              required
              rows="5"
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              placeholder="اكتب رسالتك أو اقتراحك هنا…"
            />
          </label>

          <button className="btn btn-green" type="submit">
            <Copy size={17} /> نسخ الرسالة
          </button>

          <button
            className="btn btn-green"
            type="button"
            onClick={() => openWhatsApp(draft)}
          >
            <MessageCircle size={17} /> إرسال الاقتراح عبر واتساب
          </button>

          {copied ? (
            <p className="form-feedback" role="status">
              تم نسخ الرسالة.
            </p>
          ) : (
            <p className="form-note">
              يمكنك نسخ الرسالة أو إرسالها مباشرة عبر واتساب.
            </p>
          )}
        </form>
      </section>
    </>
  );
}

function Gallery() {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const pics = [
    {
      src: townImage,
      alt: "منظر بانورامي لبلدة سهوة الخضر"
    },
    {
      src: landmarkImage,
      alt: "المعلم على التلة الصخرية"
    },
    {
      src: townImage,
      alt: "مشهد من البلدة والريف المحيط"
    }
  ];

  const go = delta =>
    setIndex(i => (i + delta + pics.length) % pics.length);

  let touchX = 0;

  return (
    <section className="wrap gallery-section">
      <SectionHeading
        eyebrow="معرض الصور"
        title="مشاهد من البلدة"
        description="صور البلدة التي زودتنا بها، مع معالجة لونية خفيفة تحافظ على أصالتها."
      />

      <div
        className="gallery-stage"
        onTouchStart={e => (touchX = e.touches[0].clientX)}
        onTouchEnd={e => {
          const diff = e.changedTouches[0].clientX - touchX;

          if (Math.abs(diff) > 45) go(diff > 0 ? -1 : 1);
        }}
      >
        <button
          onClick={() => go(-1)}
          className="gallery-arrow prev"
          aria-label="الصورة السابقة"
        >
          <ChevronRight />
        </button>

        <img
          src={pics[index].src}
          alt={pics[index].alt}
          onClick={() => setLightbox(true)}
          role="button"
          tabIndex="0"
          onKeyDown={e => e.key === "Enter" && setLightbox(true)}
        />

        <button
          onClick={() => go(1)}
          className="gallery-arrow next"
          aria-label="الصورة التالية"
        >
          <ChevronLeft />
        </button>

        <div className="gallery-counter">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(pics.length).padStart(2, "0")}
        </div>
      </div>

      <div className="gallery-dots">
        {pics.map((p, i) => (
          <button
            key={i}
            aria-label={`عرض الصورة ${i + 1}`}
            className={index === i ? "active" : ""}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="عرض الصورة"
        >
          <button
            onClick={() => setLightbox(false)}
            className="lightbox-close"
            aria-label="إغلاق"
          >
            <X />
          </button>

          <button onClick={() => go(-1)} className="gallery-arrow prev">
            <ChevronRight />
          </button>

          <img src={pics[index].src} alt={pics[index].alt} />

          <button onClick={() => go(1)} className="gallery-arrow next">
            <ChevronLeft />
          </button>
        </div>
      )}
    </section>
  );
}

function NotFound() {
  return (
    <section className="not-found wrap">
      <span>404</span>

      <h1>الصفحة غير موجودة</h1>

      <p>قد يكون الرابط غير صحيح أو أن الصفحة لم تُضف بعد.</p>

      <Link to="/" className="btn btn-green">
        العودة للرئيسية <ArrowLeft />
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="directory" element={<Directory />} />
        <Route path="directory/:id" element={<BusinessDetail />} />
        <Route path="discover" element={<Discover />} />
        <Route path="news" element={<News />} />
        <Route path="news/:id" element={<NewsDetail />} />
        <Route path="add-business" element={<AddBusiness />} />
        <Route path="contact" element={<Contact />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      </Routes>
    </SiteDataProvider>
  );
}
