export const categories = [
  "الكل", "محلات تجارية", "مواد غذائية", "مطاعم ومقاهٍ",
  "أطباء ومراكز صحية", "مهندسون وخدمات مهنية", "حرفيون وصيانة",
  "مشاريع منزلية", "خدمات متنوعة"
];

export const businesses = [
  { id:"sample-bakery", name:"مثال: مخبز تقليدي", category:"مواد غذائية", description:"نموذج توضيحي لبطاقة مخبز محلي يقدّم الخبز والمعجنات اليومية.", sample:true, services:["خبز يومي","معجنات","طلبات المناسبات"] },
  { id:"sample-olive-press", name:"مثال: معصرة زيتون", category:"مشاريع منزلية", description:"نموذج توضيحي لنشاط زراعي يخدم موسم قطاف الزيتون وعصره.", sample:true, services:["عصر الزيتون","تعبئة الزيت"] },
  { id:"sample-carpenter", name:"مثال: ورشة نجارة", category:"حرفيون وصيانة", description:"نموذج توضيحي لورشة حرفية تعمل في صناعة الأثاث والأبواب الخشبية.", sample:true, services:["أثاث منزلي","أبواب ونوافذ","صيانة"] },
  { id:"sample-grocery", name:"مثال: بقالية الحي", category:"محلات تجارية", description:"نموذج توضيحي لمحل تجاري يوفّر الاحتياجات اليومية للأسر.", sample:true },
  { id:"sample-tutoring", name:"مثال: مركز دروس تقوية", category:"خدمات متنوعة", description:"نموذج توضيحي لنشاط تعليمي يقدّم دروس دعم للطلاب.", sample:true },
  { id:"sample-electrician", name:"مثال: خدمات كهرباء منزلية", category:"حرفيون وصيانة", description:"نموذج توضيحي لمقدّم خدمة صيانة وتمديدات كهربائية.", sample:true }
];

export const places = [
  {id:"olive-groves", title:"بساتين الزيتون", category:"الطبيعة", description:"مساحة لتوثيق بساتين البلدة ومواسمها بالصور والمعلومات التي يشاركها الأهالي.", image:`${import.meta.env.BASE_URL}images/town-aerial.jpg`, sample:true},
  {id:"hilltop", title:"المعلم على التلة", category:"المعالم", description:"صورة للمعلم الظاهر على التلة وإطلالته على السهول المحيطة. التفاصيل بحاجة إلى توثيق محلي.", image:`${import.meta.env.BASE_URL}images/hilltop-landmark.jpg`, sample:true},
  {id:"town-view", title:"مشهد من البلدة", category:"الحياة الريفية", description:"لقطة بانورامية للبلدة، تُستخدم للتعريف بمشهدها العمراني والريف المحيط بها.", image:`${import.meta.env.BASE_URL}images/town-aerial.jpg`, sample:true},
  {id:"public-spaces", title:"الأماكن العامة", category:"الأماكن العامة", description:"قسم مخصص لإضافة الساحات ونقاط اللقاء بعد تزويدنا بمعلومات مؤكدة.", image:`${import.meta.env.BASE_URL}images/town-aerial.jpg`, sample:true}
];

export const articles = [
  {id:"welcome", title:"إطلاق الدليل المجتمعي — نموذج توضيحي", excerpt:"مساحة للتعريف بالموقع ودعوة أبناء البلدة للمشاركة بالمعلومات والصور.", image:`${import.meta.env.BASE_URL}images/town-aerial.jpg`, sample:true, body:["هذا محتوى تجريبي لتوضيح شكل صفحة الخبر، وليس إعلاناً عن حدث حقيقي.","يمكن استبدال النص بمعلومة مجتمعية موثّقة عند توفرها."]},
  {id:"olive-season", title:"مواسم الأرض — مساحة للقصص المحلية", excerpt:"نموذج لقصة عن مواسم الزراعة كما يرويها أهل البلدة.", image:`${import.meta.env.BASE_URL}images/hilltop-landmark.jpg`, sample:true, body:["هذه قصة توضيحية فقط. أضف هنا رواية موثقة من أحد أبناء البلدة."]},
  {id:"community", title:"مبادرات أهل البلدة — نموذج", excerpt:"قسم مفتوح لتوثيق المبادرات المجتمعية بعد التحقق من تفاصيلها.", image:`${import.meta.env.BASE_URL}images/town-aerial.jpg`, sample:true, body:["هذا خبر تجريبي يوضح تصميم صفحة المقال."]}
];