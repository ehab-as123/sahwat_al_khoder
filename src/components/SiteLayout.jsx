
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ArrowUpLeft,
  Search,
  ChevronLeft,
  Facebook,
  Instagram,
  MessageCircle
} from "lucide-react";
import { businesses } from "../data/content";

const nav = [
  ["/", "الرئيسية"],
  ["/about", "عن البلدة"],
  ["/directory", "دليل الأنشطة"],
  ["/discover", "اكتشف"],
  ["/news", "أخبار ومجتمع"]
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const searchResults = businesses
    .filter((item) =>
      `${item.name} ${item.category} ${item.description} ${(item.services || []).join(" ")}`
        .toLocaleLowerCase("ar")
        .includes(searchQuery.trim().toLocaleLowerCase("ar"))
    )
    .slice(0, 6);

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
  }, [location.pathname]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);

    fn();
    window.addEventListener("scroll", fn, { passive: true });

    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSearchOpen(false);
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener("keydown", fn);

    return () => window.removeEventListener("keydown", fn);
  }, []);

  const goToResult = (id) => {
    setSearchOpen(false);
    setSearchQuery("");
    navigate(`/directory/${id}`);
  };

  return (
    <>
      <header className={`site-header ${scrolled || searchOpen ? "scrolled" : ""}`}>
        <div className="header-inner wrap">
          <Link to="/" className="brand" aria-label="سهوة الخضر — الصفحة الرئيسية">
            <span className="brand-mark">خ</span>
            <span className="brand-copy">
              <strong>سهوة الخضر</strong>
              <small>حكاية أرض وأهل</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="التنقل الرئيسي">
            {nav.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="header-search"
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="ابحث في دليل الأنشطة"
              title="البحث في الدليل (Ctrl+K)"
            >
              <Search size={19} />
              <span>بحث</span>
            </button>

            <Link className="header-cta" to="/add-business">
              أضف نشاطك <ArrowUpLeft size={16} />
            </Link>
          </div>

          <button
            className="menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {searchOpen && (
        <div
          className="search-overlay"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <section
            className="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="البحث في دليل البلدة"
          >
            <div className="search-dialog-head">
              <span className="eyebrow">دليل سهوة الخضر</span>

              <button
                type="button"
                className="search-close"
                onClick={() => setSearchOpen(false)}
                aria-label="إغلاق البحث"
              >
                <X size={20} />
              </button>
            </div>

            <label className="header-search-input">
              <Search size={21} />

              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ما النشاط أو الخدمة التي تبحث عنها؟"
                aria-label="اكتب اسم النشاط أو الخدمة"
              />

              <kbd>ESC</kbd>
            </label>

            <div className="search-results" aria-live="polite">
              {!searchQuery.trim() ? (
                <div className="search-hint">
                  ابدأ بكتابة اسم نشاط أو فئة خدمة للبحث في الدليل.
                </div>
              ) : searchResults.length ? (
                searchResults.map((item) => (
                  <button
                    type="button"
                    className="search-result"
                    key={item.id}
                    onClick={() => goToResult(item.id)}
                  >
                    <span className="search-result-icon">
                      <Search size={16} />
                    </span>

                    <span className="search-result-copy">
                      <strong>{item.name}</strong>
                      <small>
                        {item.category} · {item.sample ? "إدراج توضيحي" : "نشاط محلي"}
                      </small>
                    </span>

                    <ChevronLeft size={17} />
                  </button>
                ))
              ) : (
                <div className="search-empty">
                  <strong>لا توجد نتائج مطابقة</strong>
                  <span>جرّب كلمة أخرى أو افتح الدليل لاستعراض الفئات.</span>

                  <Link to="/directory" onClick={() => setSearchOpen(false)}>
                    استعراض الدليل <ChevronLeft size={16} />
                  </Link>
                </div>
              )}
            </div>

            <div className="search-dialog-foot">
              <span>البحث يشمل الاسم والفئة والوصف والخدمات</span>

              <Link to="/directory" onClick={() => setSearchOpen(false)}>
                الدليل الكامل <ChevronLeft size={15} />
              </Link>
            </div>
          </section>
        </div>
      )}

      {open && (
        <div className="mobile-menu">
          <nav aria-label="قائمة الهاتف">
            {nav.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  isActive ? "mobile-link active" : "mobile-link"
                }
              >
                {label}
              </NavLink>
            ))}

            <button
              type="button"
              className="mobile-link mobile-search-link"
              onClick={() => {
                setOpen(false);
                setSearchOpen(true);
              }}
            >
              <Search size={17} /> البحث في الدليل
            </button>

            <Link to="/add-business" className="mobile-link mobile-cta">
              أضف نشاطك إلى الدليل
            </Link>
          </nav>

          <button
            className="menu-scrim"
            aria-label="إغلاق القائمة"
            onClick={() => setOpen(false)}
          />
        </div>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <div className="brand-mark">خ</div>
          <h3>سهوة الخضر</h3>
          <p>
            مساحة رقمية تجمع حكاية الأرض وأهلها، وتفتح باب المشاركة لكل أبناء البلدة.
          </p>
        </div>

        <div>
          <h4>استكشف</h4>
          <Link to="/about">عن البلدة</Link>
          <Link to="/directory">دليل الأنشطة</Link>
          <Link to="/discover">أماكن البلدة</Link>
          <Link to="/news">أخبار ومجتمع</Link>
        </div>

        <div>
          <h4>شارك معنا</h4>
          <Link to="/add-business">أضف نشاطك</Link>
          <Link to="/contact">تواصل معنا</Link>

          <div className="social-links">
            <a
              href="https://www.facebook.com/share/19gjBxz8kf/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
            >
              <Facebook size={20} />
            </a>

            <a
              href="https://www.instagram.com/ehab_as_?bqrl=eDRuYXJuMTc3aGpi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram size={20} />
            </a>

            <a
              href="https://wa.me/963951520789?s=t"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
          </div>

          <p className="footer-note">
            المحتوى التجريبي موسوم بوضوح، والمعلومات الحقيقية تُضاف بعد التحقق.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="wrap">
          <span>© {new Date().getFullYear()} سهوة الخضر — دليل البلدة</span>
          <span>صُمّم بروح البلدة وبمحبة أهلها</span>
        </div>
      </div>
    </footer>
  );
}

export default function SiteLayout() {
  return (
    <>
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />

      <a
        className="back-top"
        href="#top"
        onClick={(e) => {
          e.preventDefault();

          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth"
          });
        }}
        aria-label="العودة إلى أعلى الصفحة"
      >
        <ArrowUpLeft size={20} />
      </a>
    </>
  );
}
