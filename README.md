# Articles Blog - Modern Dark Theme

A professional, modern blog platform with a sleek dark theme, perfect for publishing articles on GitHub Pages.

## ✨ Features

- **Modern Dark Theme** - Professional dark color scheme with smooth gradients
- **Search Functionality** - Real-time search across all articles
- **Category Filtering** - Filter articles by category with smooth animations
- **Responsive Design** - Works perfectly on all devices
- **Smooth Animations** - Beautiful transitions and hover effects
- **Clean UI** - Minimalist design focused on content
- **About Page** - Dedicated about page included

## 🚀 Setup GitHub Pages

### روش 1: ریپازیتوری با نام `username.github.io`

1. یک ریپازیتوری جدید در GitHub با نام `username.github.io` ایجاد کنید (username را با نام کاربری خود جایگزین کنید)
2. تمام فایل‌های پروژه را به این ریپازیتوری push کنید
3. به **Settings** → **Pages** بروید
4. در بخش **Source**، شاخه `main` (یا `master`) را انتخاب کنید
5. روی **Save** کلیک کنید
6. سایت شما در `https://username.github.io` در دسترس خواهد بود

### روش 2: ریپازیتوری با نام دلخواه

1. تمام فایل‌ها را به ریپازیتوری خود push کنید
2. به **Settings** → **Pages** بروید
3. در بخش **Source**، شاخه `main` را انتخاب کنید
4. روی **Save** کلیک کنید
5. سایت شما در `https://username.github.io/repository-name` در دسترس خواهد بود

**نکته:** برای استفاده از `username.github.io` بدون نام ریپازیتوری، باید نام ریپازیتوری دقیقاً `username.github.io` باشد.

## 📝 Adding a New Article

شما می‌توانید مقالات را به دو صورت اضافه کنید:

### روش 1: استفاده از Markdown (پیشنهادی) ✨

1. **ایجاد فایل Markdown:**
   - یک فایل `.md` جدید در پوشه `articles/` ایجاد کنید (مثلاً: `articles/my-article.md`)

2. **نوشتن محتوا:**
   - از فایل `articles/sample-article.md` به عنوان الگو استفاده کنید
   - محتوای خود را با Markdown بنویسید

3. **اضافه کردن به articles.json:**
   ```json
   {
       "id": 2,
       "title": "Your Article Title",
       "description": "Short description of your article",
       "date": "2024-01-20",
       "file": "articles/my-article.md",
       "category": "Technology"
   }
   ```

### روش 2: استفاده از HTML

1. **ایجاد فایل HTML:**
   - یک فایل HTML جدید در پوشه `articles/` ایجاد کنید
   - از `articles/welcome.html` به عنوان الگو استفاده کنید

2. **اضافه کردن به articles.json:**
   ```json
   {
       "id": 2,
       "title": "Your Article Title",
       "description": "Short description of your article",
       "date": "2024-01-20",
       "file": "articles/my-article.html",
       "category": "General"
   }
   ```

### Commit & Push
بعد از اضافه کردن مقاله، تغییرات را commit و push کنید. مقاله جدید به صورت خودکار در صفحه اصلی نمایش داده می‌شود!

## 📁 File Structure

```
.
├── index.html              # Homepage with article listing
├── article.html            # Markdown article viewer
├── about.html              # About page
├── articles.json           # Articles database
├── style.css              # Dark theme styles
├── script.js              # Search & filter functionality
├── articles/              # Article files folder
│   ├── welcome.html       # Sample HTML article
│   └── sample-article.md  # Sample Markdown article
└── README.md              # This file
```

## 🎨 Customization

### Colors
Edit CSS variables in `style.css`:

```css
:root {
    --bg-primary: #0a0a0a;
    --accent: #6366f1;
    /* ... more variables */
}
```

### Typography
The site uses Inter font from Google Fonts. You can change it in the `<head>` section of HTML files.

### Categories
Categories are automatically generated from articles. Just use consistent category names in `articles.json`.

## 💡 Tips

- **تاریخ:** از فرمت `YYYY-MM-DD` استفاده کنید (مثلاً: `2024-01-20`)
- **توضیحات:** کوتاه و مختصر بنویسید (حدود 100-150 کاراکتر)
- **مرتب‌سازی:** مقالات به صورت خودکار بر اساس تاریخ مرتب می‌شوند (جدیدترین اول)
- **دسته‌بندی:** از نام‌های یکسان برای دسته‌بندی استفاده کنید
- **Markdown:** برای نوشتن راحت‌تر، از فایل‌های `.md` استفاده کنید
- **جستجو:** جستجو در عنوان، توضیحات و دسته‌بندی مقالات کار می‌کند

## 📄 License

Free to use for personal and commercial projects.
