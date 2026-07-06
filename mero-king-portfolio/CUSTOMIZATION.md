# 🎯 دليل التخصيص والتطوير

## 📌 تخصيص المعلومات الأساسية

### 1. غيّر اسمك في index.html

ابحث عن جميع مواقع "Mero King" واستبدلها باسمك:

```html
<!-- في Header -->
<span class="logo-text">اسمك هنا</span>

<!-- في Hero -->
<p class="hero-subtitle">اسمك هنا</p>

<!-- في JSON-LD -->
"name": "اسمك هنا",
```

### 2. حدّث بيانات الاتصال

في قسم **Contact**:
```html
<!-- البريد -->
<a href="mailto:bk@meroking.com">بريدك@example.com</a>

<!-- الهاتف -->
<a href="tel:+201234567890">+20 رقمك</a>

<!-- الموقع -->
<p>دولتك - مدينتك</p>
```

### 3. أضف روابط وسائل التواصل

في قسم **Social Links**:
```html
<a href="https://linkedin.com/in/yourprofile">LinkedIn</a>
<a href="https://github.com/yourprofile">GitHub</a>
<a href="https://twitter.com/yourprofile">Twitter</a>
```

---

## 🎨 تخصيص الألوان

افتح `styles.css` واعدّل متغيرات الألوان:

### الثيم المظلم (الافتراضي)
```css
:root {
  /* الألوان الأساسية */
  --primary-dark: #0E1E2A;    /* الأسود الأساسي */
  --secondary-dark: #1E3A5F;  /* الأزرق الغامق */
  --accent: #4FC3F7;          /* الأزرق السماوي */
  --accent-light: #81D4FA;    /* أزرق فاتح */
  --warning: #FFD54F;         /* الأصفر */
  
  /* النصوص */
  --text-primary: #FFFFFF;       /* أبيض */
  --text-secondary: #B0BEC5;     /* رمادي فاتح */
  --text-muted: #78909C;         /* رمادي غامق */
}
```

### أمثلة على لوحات ألوان أخرى

#### الأرجواني والأزرق:
```css
--primary-dark: #2D1B4E;
--accent: #7C3AED;
--warning: #EC4899;
```

#### الأخضر والأزرق:
```css
--primary-dark: #1B3A2A;
--accent: #10B981;
--warning: #34D399;
```

#### البرتقالي والأحمر:
```css
--primary-dark: #3A2B1E;
--accent: #F97316;
--warning: #EF4444;
```

---

## 🖼️ إضافة صور المشاريع

### الخطوة 1: تحضير الصور
- تأكد من أن الصور بحجم **400×300px** (أو أي حجم - سيتم تعديل الحجم تلقائياً)
- استخدم **JPG أو PNG**
- ضع الصور في مجلد `assets/images/`

### الخطوة 2: استبدال الصور في index.html
```html
<img src="assets/images/project-1.jpg" alt="وصف مشروعك">
```

### الخطوة 3: إضافة مشاريع إضافية
انسخ هذا الكود وأضفه بعد آخر project-card:

```html
<article class="project-card">
  <div class="project-image">
    <img src="assets/images/project-new.jpg" alt="وصف مشروعك" loading="lazy" width="400" height="300">
    <div class="project-overlay">
      <a href="https://github.com/yourproject" class="project-link" role="button">معاينة</a>
    </div>
  </div>
  <div class="project-content">
    <h3 class="project-title">عنوان مشروعك</h3>
    <p class="project-description">وصف قصير عن المشروع وأهميته</p>
    <div class="project-tech">
      <span class="tech-tag">React</span>
      <span class="tech-tag">Node.js</span>
      <span class="tech-tag">MongoDB</span>
    </div>
  </div>
</article>
```

---

## 📄 تحديث السيرة الذاتية (CV)

### الطريقة 1: استبدال resume.pdf
1. أنشئ ملف PDF بسيرتك الذاتية
2. أعد تسميته إلى `resume.pdf`
3. ضعه في مجلد `assets/`
4. استبدل الملف الموجود

### الطريقة 2: استخدام رابط خارجي
في `index.html`:
```html
<a href="https://drive.google.com/file/d/..." download class="btn btn-secondary">تحميل السيرة الذاتية</a>
```

---

## 🔧 إعداد نموذج الاتصال

### الخيار 1: Formspree (مُستحسن)

1. اذهب إلى [formspree.io](https://formspree.io)
2. انقر على "Create"
3. أدخل بريدك الإلكتروني
4. انسخ `FORM_ID` من الرابط
5. في `index.html`، غيّر:
```html
<form method="POST" action="https://formspree.io/f/YOUR_FORM_ID">
```

### الخيار 2: EmailJS
1. اذهب إلى [emailjs.com](https://emailjs.com)
2. أنشئ حسابًا مجانيًا
3. اتبع الخطوات لإعداد الخدمة
4. أضف كود EmailJS إلى `script.js`

### الخيار 3: موقعك الخاص
إذا كان لديك backend، غيّر `action` إلى:
```html
<form method="POST" action="https://yourserver.com/contact">
```

---

## 📱 تخصيص الاستجابة

### تغيير breakpoints
في `styles.css`:
```css
/* تاب */
@media (max-width: 1024px) {
  /* تعديلاتك هنا */
}

/* موبيل */
@media (max-width: 768px) {
  /* تعديلاتك هنا */
}

/* موبيل صغير */
@media (max-width: 480px) {
  /* تعديلاتك هنا */
}
```

---

## ⚡ تحسينات الأداء

### 1. ضغط الصور
```bash
# استخدام ImageMagick
convert project-1.jpg -resize 400x300 -quality 85 project-1-optimized.jpg
```

### 2. استخدام WebP
```html
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="">
</picture>
```

### 3. Minify CSS و JS
```bash
# استخدام online tools:
# https://www.minifycode.com/
# أو استخدام Build Tools مثل:
npm install -g csso-cli uglify-js
```

---

## 🌐 إضافة Google Analytics

أضف هذا في `<head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 🔐 SEO والأمان

### تحديث Meta Tags
في `<head>` من `index.html`:
```html
<meta name="description" content="وصفك الفريد">
<meta name="keywords" content="كلماتك الرئيسية">
<meta property="og:title" content="عنوانك">
<meta property="og:description" content="وصفك">
<meta property="og:image" content="assets/images/preview.jpg">
```

### Canonical URL
```html
<link rel="canonical" href="https://yourdomainname.com">
```

---

## 🚀 النشر

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/username.github.io
git push -u origin main
```

### Netlify Drag & Drop
1. اذهب إلى [netlify.com](https://netlify.com)
2. اسحب مجلد المشروع
3. تم النشر!

### Vercel
```bash
npm install -g vercel
vercel
```

---

## 🐛 استكشاف الأخطاء

### مشاكل شائعة وحلولها

| المشكلة | الحل |
|--------|------|
| الثيم لا يتغير | تأكد من تفعيل JavaScript، امسح الـ cache |
| الصور لا تظهر | تحقق من الأسماء والمسارات، استخدم مسارات نسبية |
| النموذج لا يرسل | تحقق من رابط Formspree، جرّب في incognito mode |
| الخطوط لا تظهر | تأكد من الاتصال بـ Google Fonts |

---

## 💡 نصائح إضافية

1. **استخدم تصوير متوافق**: قم بتصوير مشاريعك بجودة عالية
2. **اكتب أوصافاً واضحة**: اشرح مشاريعك بشكل مختصر وواضح
3. **حدّث محتواك**: أضف مشاريع جديدة كلما أنهيت مشروعاً
4. **تفاعل مع الزوار**: رد على رسائل الاتصال بسرعة
5. **شارك على وسائل التواصل**: اربط موقعك بحساباتك

---

**استمتع بتخصيص بورتفوليوك! 🎉**
