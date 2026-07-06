# 🚀 Mero King Portfolio

**Mero King Portfolio** هو مشروع ويب بورتفوليو احترافي حديث يعرض أعمالك وخدماتك بطريقة مثيرة وجذابة.

## ✨ الميزات

### 🎨 تصميم عصري
- **ثيم مظلم وفاتح**: تبديل سلس بين الثيمات مع حفظ الخيار في `localStorage`
- **ألوان جذابة**: لوحة ألوان احترافية (أزرق سماوي، أصفر، أبيض)
- **تصميم مستجيب**: يعمل بشكل مثالي على الهاتف والتابلت وسطح المكتب

### 🎭 الأقسام
1. **Header**: لوجو مميز مع روابط التنقل وزر تبديل الثيم
2. **Hero Section**: عرض تقديمي ساحر مع مكعب 3D متحرك
3. **About Section**: نبذة عنك، مهاراتك مع أشرطة تقدم، وإحصائيات مهنية
4. **Work/Projects**: عرض شبكة لـ 6 مشاريع مع صور وتقنيات المستخدمة
5. **Contact Section**: نموذج اتصال متقدم مع التحقق من الصحة
6. **Footer**: حقوق محفوظة مع السنة التلقائية

### ⚙️ التقنيات المستخدمة
- **HTML5**: بناء دلالي (Semantic HTML)
- **CSS3**: متغيرات CSS، Grid، Flexbox، Animations
- **JavaScript**: DOM manipulation، Event Listeners، localStorage
- **Google Fonts**: Cairo و Poppins للخطوط العربية والإنجليزية

### 🚀 الأداء والأمان
- ✅ Lazy Loading للصور
- ✅ Minified CSS و JavaScript
- ✅ SEO Optimized (Meta Tags، JSON-LD)
- ✅ Accessibility (ARIA labels، Keyboard Navigation)
- ✅ Performance Best Practices

## 📁 هيكل المشروع

```
mero-king-portfolio/
├── index.html           # الملف الرئيسي
├── styles.css           # الأنماط الرئيسية
├── script.js            # السكريبتات التفاعلية
├── assets/
│   ├── images/          # صور المشاريع
│   │   ├── project-1.jpg
│   │   ├── project-2.jpg
│   │   ├── project-3.jpg
│   │   ├── project-4.jpg
│   │   ├── project-5.jpg
│   │   └── project-6.jpg
│   ├── icons/           # أيقونات اختيارية
│   └── resume.pdf       # السيرة الذاتية
└── README.md            # هذا الملف

```

## 🚀 البدء السريع

### الطريقة 1: فتح مباشر
1. ادخل إلى مجلد المشروع
2. افتح ملف `index.html` مباشرة في المتصفح

### الطريقة 2: استخدام Live Server (مستحسن)
1. أفتح المشروع في VS Code
2. ثبت إضافة "Live Server" من Marketplace
3. اضغط كليك يمين على `index.html` واختر "Open with Live Server"
4. سيفتح المشروع في متصفح بـ auto-reload

### الطريقة 3: Python Server
```bash
# Python 3
python -m http.server 8000

# أو Python 2
python -m SimpleHTTPServer 8000
```
ثم ادخل إلى `http://localhost:8000` في متصفحك

## ✏️ التخصيص

### تغيير الألوان
افتح `styles.css` وغيّر متغيرات الألوان في `:root`:
```css
:root {
  --primary-dark: #0E1E2A;     /* لونك الأساسي */
  --accent: #4FC3F7;           /* اللون الثانوي */
  --warning: #FFD54F;          /* لون التحفيز */
  /* ... */
}
```

### إضافة مشاريعك
عدّل قسم `Work` في `index.html`:
1. استبدل صور المشاريع في مجلد `assets/images/`
2. غيّر العناوين والأوصاف
3. أضف روابط حقيقية لمشاريعك

### تحديث معلوماتك
1. غيّر الاسم من "Mero King" إلى اسمك
2. أضف بريدك الإلكتروني الفعلي
3. أضف روابط LinkedIn و GitHub الخاصة بك

### إعداد نموذج الاتصال
#### الخيار 1: استخدام Formspree (مجاني)
1. اذهب إلى [formspree.io](https://formspree.io)
2. أنشئ نموذج جديد واحصل على `FORM_ID`
3. غيّر `action` في النموذج بـ `index.html`:
```html
<form method="POST" action="https://formspree.io/f/YOUR_FORM_ID">
```

#### الخيار 2: استخدام mailto
النموذج حالياً يستخدم `mailto` كـ fallback - سيفتح برنامج البريد الافتراضي

## 🎨 المتغيرات المتاحة

### الألوان
- `--primary-dark`: اللون الأساسي الأسود
- `--secondary-dark`: اللون الثانوي
- `--accent`: اللون السماوي المميز
- `--accent-light`: نسخة فاتحة من الـ accent
- `--warning`: لون التحفيز (أصفر)
- `--text-primary`: النص الأبيض
- `--text-secondary`: النص الرمادي

### المسافات
- `--spacing-xs`: 0.25rem
- `--spacing-sm`: 0.5rem
- `--spacing-md`: 1rem
- `--spacing-lg`: 1.5rem
- `--spacing-xl`: 2rem
- `--spacing-2xl`: 3rem

### الانتقالات
- `--transition-fast`: 150ms
- `--transition-base`: 300ms
- `--transition-slow`: 500ms

## 📱 الاستجابة

المشروع مصمم للعمل على جميع الأحجام:
- **الهواتف الذكية**: < 480px
- **التابلت**: 480px - 1024px
- **سطح المكتب**: > 1024px

## ♿ إمكانية الوصول

- ✅ علامات ARIA المناسبة
- ✅ التنقل عبر لوحة المفاتيح
- ✅ نصوص بديلة للصور
- ✅ تباين ألوان محسّن
- ✅ دعم prefers-reduced-motion

## 📊 SEO

المشروع يتضمن:
- ✅ Meta Tags (description، keywords)
- ✅ Open Graph Tags
- ✅ JSON-LD Structured Data
- ✅ Canonical URLs
- ✅ Semantic HTML

## 🔒 الأمان

- ✅ لا توجد أي مكتبات خارجية معقدة
- ✅ معالجة آمنة لـ Forms
- ✅ التحقق من صحة البيانات من الـ Client
- ✅ No external dependencies (بدون npm)

## 📦 النشر

### نشر على GitHub Pages
1. أنشئ repository باسم `username.github.io`
2. ارفع جميع الملفات
3. سيكون موقعك متاح على `https://username.github.io`

### نشر على Netlify
1. اذهب إلى [netlify.com](https://netlify.com)
2. اختر "Deploy from Git"
3. اربط مع مستودع GitHub الخاص بك
4. سينشر تلقائياً عند كل تعديل

### نشر على Vercel
1. اذهب إلى [vercel.com](https://vercel.com)
2. استورد مشروعك
3. سيتم النشر تلقائياً

## 🐛 استكشاف الأخطاء

### لا يعمل الثيم Toggle
- تأكد من تفعيل JavaScript
- تحقق من console للأخطاء (F12)

### الصور لا تظهر
- تأكد من وضع الصور في `assets/images/`
- تحقق من أسماء الملفات (حساسة لحالة الأحرف)

### النموذج لا يرسل
- تحقق من إعدادات Formspree
- انظر إلى console للأخطاء
- استخدم fallback mailto

## 📝 الترخيص

هذا المشروع مفتوح المصدر ومتاح للاستخدام الشخصي والتجاري.

## 🤝 المساهمة

نرحب بأي تحسينات أو إضافات! يمكنك:
1. Fork المشروع
2. أنشئ branch جديد
3. قدم Pull Request

## 📞 التواصل

لأي أسئلة أو استفسارات:
- 📧 البريد: contact@meroking.com
- 🔗 LinkedIn: [Mero King](https://linkedin.com/in/meroking)
- 💻 GitHub: [@meroking](https://github.com/meroking)

---

**استمتع ببناء بورتفوليو رائع! 🚀**

آخر تحديث: نوفمبر 2024
