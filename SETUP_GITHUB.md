# راهنمای ایجاد ریپازیتوری mh.github.io

## 🚀 مراحل ایجاد ریپازیتوری در GitHub

### روش 1: از طریق وب‌سایت GitHub (ساده‌ترین)

1. **ورود به GitHub:**
   - به [github.com](https://github.com) بروید
   - وارد حساب کاربری خود شوید

2. **ایجاد ریپازیتوری جدید:**
   - روی علامت **+** در بالای صفحه کلیک کنید
   - **New repository** را انتخاب کنید

3. **تنظیمات ریپازیتوری:**
   - **Repository name:** `mh.github.io` (دقیقاً همین نام)
   - **Description:** (اختیاری) مثلاً: "My Articles Blog"
   - **Public** یا **Private** را انتخاب کنید
   - **⚠️ مهم:** تیک **Add a README file** را نزنید (فایل‌های ما خودمان اضافه می‌کنیم)
   - روی **Create repository** کلیک کنید

4. **آپلود فایل‌ها:**
   - بعد از ایجاد ریپازیتوری، دستورات زیر را در Terminal اجرا کنید:

```bash
# اگر Git نصب ندارید، ابتدا Git را نصب کنید
# سپس این دستورات را اجرا کنید:

git init
git add .
git commit -m "Initial commit - Articles Blog"
git branch -M main
git remote add origin https://github.com/mh/mh.github.io.git
git push -u origin main
```

### روش 2: استفاده از GitHub Desktop

1. **نصب GitHub Desktop:**
   - از [desktop.github.com](https://desktop.github.com) دانلود کنید

2. **ایجاد ریپازیتوری:**
   - File → New Repository
   - Name: `mh.github.io`
   - Path: مسیر پوشه پروژه شما
   - روی **Create Repository** کلیک کنید

3. **Publish to GitHub:**
   - روی **Publish repository** کلیک کنید
   - نام کاربری را انتخاب کنید
   - روی **Publish** کلیک کنید

### روش 3: استفاده از Git در Terminal

```bash
# 1. به پوشه پروژه بروید
cd C:\Users\USER\github.io

# 2. Git را initialize کنید
git init

# 3. تمام فایل‌ها را اضافه کنید
git add .

# 4. Commit کنید
git commit -m "Initial commit - Articles Blog"

# 5. شاخه را main کنید
git branch -M main

# 6. ریپازیتوری GitHub را اضافه کنید (بعد از ایجاد در GitHub)
git remote add origin https://github.com/mh/mh.github.io.git

# 7. Push کنید
git push -u origin main
```

## ⚙️ فعال‌سازی GitHub Pages

بعد از push کردن فایل‌ها:

1. به ریپازیتوری `mh.github.io` در GitHub بروید
2. روی **Settings** کلیک کنید
3. در منوی سمت چپ، **Pages** را انتخاب کنید
4. در بخش **Source**:
   - **Branch:** `main` را انتخاب کنید
   - **Folder:** `/ (root)` را انتخاب کنید
5. روی **Save** کلیک کنید
6. چند دقیقه صبر کنید
7. سایت شما در `https://mh.github.io` در دسترس خواهد بود!

## 🔐 تنظیمات Git (اگر قبلاً انجام نداده‌اید)

```bash
# تنظیم نام کاربری
git config --global user.name "Your Name"

# تنظیم ایمیل
git config --global user.email "your.email@example.com"
```

## ✅ بررسی

بعد از چند دقیقه:
- به `https://mh.github.io` بروید
- باید سایت شما نمایش داده شود!

## 📝 نکات مهم

- نام ریپازیتوری باید دقیقاً `mh.github.io` باشد
- نام کاربری GitHub شما باید `mh` باشد
- اگر نام کاربری شما `mh` نیست، باید از `username.github.io` استفاده کنید
- بعد از هر تغییر، فایل‌ها را commit و push کنید

