# إعداد لوحة إدارة سهوة الخضر

لوحة الإدارة مضافة إلى المشروع الحالي على المسار `/#/admin` (لأن المشروع يستخدم HashRouter)، وتُبقي صفحات الموقع الحالية كما هي. يلزم إعداد Supabase مرة واحدة كي تحفظ البيانات وتظهر للزوار.

## الإعداد المجاني

1. أنشئ مشروعاً في Supabase (الخطة المجانية).
2. من **Project Settings → API** انسخ Project URL و`anon` / `publishable` key.
3. أنشئ ملف `.env` في مجلد المشروع بجانب `package.json` وانسخ محتويات `.env.example` إليه، ثم ضع القيم الحقيقية.
4. من **SQL Editor** افتح `supabase-admin-setup.sql`. أنشئ حسابك من **Authentication → Users → Add user** داخل لوحة Supabase، ثم انسخ UUID الخاص به.
5. استبدل جميع مرات `YOUR_ADMIN_USER_UUID` داخل ملف SQL بالـ UUID، ثم نفّذ SQL. لا تنفذ سياسات الإدارة قبل استبدال placeholder.
6. من **Storage** أنشئ bucket اسمه `town-images` واجعله Public.
7. من مجلد المشروع شغّل `npm install` ثم `npm run dev`. افتح `/#/admin` وسجّل الدخول بالحساب الذي أنشأته.

## ما تديره اللوحة

- الأنشطة والمحلات: الاسم، الفئة، الوصف، المنطقة، التواصل، الخدمات والصورة.
- الأماكن والمعالم: الاسم، التصنيف، الوصف والصورة.
- الأخبار: العنوان، الملخص، الصورة ونص الفقرات.
- إضافة وتعديل وحذف، مع رفع الصور إلى Storage.

## حماية الإدارة

لا تعتمد الحماية على إخفاء صفحة الأدمن فقط: سياسات Row Level Security في SQL تحصر الكتابة ورفع الصور بحساب UUID الذي تحدده. المفتاح المستخدم في `.env` هو المفتاح العام anon/publishable فقط. **لا تضع service_role key في واجهة React أو GitHub.**

## نشر GitHub Pages

ملف `.env` محلي ولا ترفعه إلى GitHub. عند البناء للنشر، عيّن المتغيرين `VITE_SUPABASE_URL` و`VITE_SUPABASE_ANON_KEY` في إعدادات GitHub Actions/Secrets الخاصة بالمستودع ثم اجعل workflow يمررهما إلى خطوة build. بيانات المحتوى تُقرأ من Supabase، بينما الموقع يبقى static على GitHub Pages.
