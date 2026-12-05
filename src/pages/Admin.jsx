import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LockKeyhole, LogOut, Plus, Pencil, Trash2, ImagePlus, ArrowRight, LoaderCircle } from "lucide-react";
import { isConfigured, getSession, signIn, signOut, fetchTable, saveRow, deleteRow, uploadImage } from "../lib/supabase";

const sections = {
  businesses: {
    label: "الأنشطة والمحلات",
    fields: [
      ["name", "اسم النشاط", "text", true],
      ["category", "الفئة", "text", true],
      ["description", "الوصف", "textarea", true],
      ["area", "المنطقة أو العنوان", "text"],
      ["contact", "وسيلة التواصل", "text"],
      ["image", "رابط الصورة", "image"],
      ["services", "الخدمات (كل خدمة بسطر)", "lines"],
    ],
  },
  places: {
    label: "الأماكن والمعالم",
    fields: [
      ["title", "اسم المكان", "text", true],
      ["category", "التصنيف", "text", true],
      ["description", "الوصف", "textarea", true],
      ["image", "رابط الصورة", "image"],
    ],
  },
  articles: {
    label: "الأخبار والمقالات",
    fields: [
      ["title", "عنوان الخبر", "text", true],
      ["excerpt", "ملخص الخبر", "textarea", true],
      ["image", "رابط الصورة", "image"],
      ["body", "محتوى الخبر (كل فقرة بسطر)", "lines"],
    ],
  },
};

const blank = (key) => Object.fromEntries(sections[key].fields.map(([field]) => [field, ""]));

function toForm(row, key) {
  const result = blank(key);
  sections[key].fields.forEach(([field, , type]) => {
    const value = row?.[field];
    result[field] = type === "lines" ? (Array.isArray(value) ? value.join("\n") : value || "") : value || "";
  });
  return result;
}

function fromForm(form, key) {
  const result = { ...form };
  sections[key].fields.forEach(([field, , type]) => {
    if (type === "lines") result[field] = form[field].split("\n").map((line) => line.trim()).filter(Boolean);
  });
  return result;
}

export default function Admin() {
  const [session, setSession] = useState(getSession());
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState("businesses");
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(blank("businesses"));
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function load(key = tab) {
    setBusy(true);
    try { setRows(await fetchTable(key)); }
    catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  useEffect(() => { if (session) load(tab); }, [session, tab]);

  async function handleLogin(event) {
    event.preventDefault();
    setBusy(true); setMessage("");
    try { setSession(await signIn(email, password)); }
    catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  function startNew() {
    setEditing(null); setFormOpen(true); setForm(blank(tab)); setMessage("");
  }

  function startEdit(row) {
    setEditing(row.id); setFormOpen(true); setForm(toForm(row, tab)); setMessage("");
  }

  async function handleSave(event) {
    event.preventDefault();
    setBusy(true); setMessage("");
    try {
      await saveRow(tab, fromForm(form, tab), editing);
      setMessage("تم حفظ المحتوى بنجاح.");
      setEditing(null); setFormOpen(false); setForm(blank(tab));
      await load(tab);
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  async function handleDelete(row) {
    if (!window.confirm("هل تريد حذف هذا المحتوى نهائياً؟")) return;
    setBusy(true);
    try { await deleteRow(tab, row.id); setMessage("تم الحذف."); await load(tab); }
    catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  async function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true); setMessage("جارٍ رفع الصورة…");
    try {
      const url = await uploadImage(file);
      setForm((current) => ({ ...current, image: url }));
      setMessage("تم رفع الصورة. احفظ العنصر لتثبيت التعديل.");
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); event.target.value = ""; }
  }

  if (!isConfigured) return (
    <main className="admin-page wrap">
      <div className="admin-notice">
        <LockKeyhole size={32} />
        <h1>تهيئة لوحة الإدارة</h1>
        <p>لوحة الأدمن جاهزة ضمن المشروع، لكن يلزم ربطها بمشروع Supabase مجاني أولاً.</p>
        <p>أضف القيمتين <code>VITE_SUPABASE_URL</code> و<code>VITE_SUPABASE_ANON_KEY</code> إلى ملف <code>.env</code>، ثم نفّذ تعليمات الإعداد المرفقة.</p>
        <Link className="text-link" to="/">العودة إلى الموقع <ArrowRight size={16}/></Link>
      </div>
    </main>
  );

  if (!session) return (
    <main className="admin-page wrap">
      <form className="admin-login" onSubmit={handleLogin}>
        <LockKeyhole size={34} />
        <span className="eyebrow">إدارة الموقع</span>
        <h1>تسجيل الدخول</h1>
        <label>البريد الإلكتروني<input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>كلمة المرور<input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        <button className="btn btn-green" disabled={busy}>{busy ? "جارٍ الدخول…" : "دخول لوحة الإدارة"}</button>
        {message && <p className="admin-message" role="status">{message}</p>}
      </form>
    </main>
  );

  return (
    <main className="admin-page wrap">
      <header className="admin-heading">
        <div><span className="eyebrow">لوحة التحكم</span><h1>إدارة محتوى سهوة الخضر</h1><p>أضف وعدّل محتوى الموقع من هنا.</p></div>
        <button className="admin-logout" onClick={async () => { await signOut(); setSession(null); }}><LogOut size={17}/> خروج</button>
      </header>
      <nav className="admin-tabs" aria-label="أقسام الإدارة">
        {Object.entries(sections).map(([key, section]) => <button key={key} className={tab === key ? "selected" : ""} onClick={() => { setTab(key); setEditing(null); setFormOpen(false); setForm(blank(key)); setMessage(""); }}>{section.label}</button>)}
      </nav>
      <div className="admin-toolbar"><h2>{sections[tab].label} <span>({rows.length})</span></h2><button className="btn btn-green" onClick={startNew}><Plus size={17}/> إضافة جديد</button></div>
      {(editing !== null || message) && <p className="admin-message" role="status">{message}</p>}
      {formOpen && <p className="admin-editing">{editing !== null ? "تعديل العنصر المحدد" : "إضافة عنصر جديد"}</p>}
      {formOpen && <form className="admin-editor" onSubmit={handleSave}>
        {sections[tab].fields.map(([field, label, type, required]) => <label key={field}>{label}
          {type === "textarea" || type === "lines" ? <textarea rows={type === "lines" ? 5 : 4} required={required} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })}/> :
            type === "image" ? <><input type="url" value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} placeholder="https://…"/><span className="admin-upload"><ImagePlus size={16}/> رفع صورة<input type="file" accept="image/*" onChange={handleUpload}/></span>{form[field] && <img className="admin-image-preview" src={form[field]} alt="معاينة الصورة"/>}</> :
            <input type="text" required={required} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })}/>}
        </label>)}
        <div className="admin-form-actions"><button className="btn btn-green" disabled={busy}>{busy ? "جارٍ الحفظ…" : "حفظ"}</button><button type="button" className="btn btn-ghost" onClick={() => { setFormOpen(false); setEditing(null); }}>إلغاء</button></div>
      </form>}
      {!formOpen && <div className="admin-list">{rows.map((row) => <article className="admin-row" key={row.id}>
        {row.image && <img src={row.image} alt="" loading="lazy"/>}
        <div className="admin-row-copy"><strong>{row.name || row.title}</strong><span>{row.category || row.excerpt || row.description || ""}</span></div>
        <button aria-label="تعديل" onClick={() => startEdit(row)}><Pencil size={17}/></button><button aria-label="حذف" onClick={() => handleDelete(row)}><Trash2 size={17}/></button>
      </article>)}
      {!rows.length && !busy && <p className="admin-empty">لا يوجد محتوى محفوظ في هذا القسم بعد. اضغط «إضافة جديد» للبدء.</p>}
      {busy && <p className="admin-empty"><LoaderCircle size={18}/> جارٍ تحميل البيانات…</p>}
      </div>}
    </main>
  );
}
