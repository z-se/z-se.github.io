# راهنمای بررسی Subdomain های GitHub Pages

این راهنما به شما کمک می‌کند بررسی کنید چه subdomain هایی در GitHub Pages موجود است.

## 🔍 روش‌های بررسی

### روش 1: بررسی در GitHub (ساده‌ترین روش)

1. **بررسی ریپازیتوری‌های خود:**
   - به صفحه **Profile** خود در GitHub بروید
   - روی **Repositories** کلیک کنید
   - لیست تمام ریپازیتوری‌های خود را می‌بینید

2. **بررسی Organization:**
   - اگر Organization دارید، به صفحه Organization بروید
   - ریپازیتوری‌های موجود را بررسی کنید

### روش 2: استفاده از GitHub API

می‌توانید از GitHub API استفاده کنید تا بررسی کنید آیا یک نام در دسترس است:

**بررسی ریپازیتوری:**
```
https://api.github.com/repos/username/repository-name
```

- اگر **404** برگرداند = نام در دسترس است ✅
- اگر **200** برگرداند = نام قبلاً استفاده شده ❌

**مثال:**
```bash
# بررسی کنید آیا john.github.io وجود دارد
curl https://api.github.com/repos/john/john.github.io

# اگر 404 برگرداند، یعنی در دسترس است
```

### روش 3: بررسی دستی در مرورگر

1. **بررسی username.github.io:**
   - در مرورگر به `https://username.github.io` بروید
   - اگر صفحه 404 نشان داد = در دسترس است ✅
   - اگر سایت نمایش داده شد = قبلاً استفاده شده ❌

2. **بررسی repository name:**
   - به `https://github.com/username/repository-name` بروید
   - اگر 404 نشان داد = نام در دسترس است ✅
   - اگر ریپازیتوری نمایش داده شد = قبلاً استفاده شده ❌

### روش 4: استفاده از GitHub CLI

اگر GitHub CLI نصب دارید:

```bash
# نصب GitHub CLI (اگر ندارید)
# Windows: winget install GitHub.cli
# Mac: brew install gh
# Linux: apt install gh

# لاگین کنید
gh auth login

# بررسی کنید آیا ریپازیتوری وجود دارد
gh repo view username/repository-name

# اگر خطا داد = در دسترس است
```

## 📝 قوانین نام‌گذاری GitHub Pages

### برای username.github.io:
- **فقط یک** ریپازیتوری با نام `username.github.io` می‌تواند وجود داشته باشد
- این ریپازیتوری باید متعلق به همان username باشد
- آدرس سایت: `https://username.github.io`

### برای repository-based pages:
- می‌توانید ریپازیتوری‌های مختلف با نام‌های مختلف داشته باشید
- آدرس سایت: `https://username.github.io/repository-name`
- مثال: `https://john.github.io/blog` یا `https://john.github.io/portfolio`

### برای Organization pages:
- اگر Organization دارید: `https://organization-name.github.io`
- می‌توانید subdomain های مختلف داشته باشید

## ✅ چک‌لیست قبل از ایجاد

قبل از ایجاد ریپازیتوری جدید:

- [ ] بررسی کنید آیا `username.github.io` قبلاً ساخته شده یا نه
- [ ] بررسی کنید نام ریپازیتوری تکراری نیست
- [ ] مطمئن شوید نام کاربری درست است
- [ ] بررسی کنید که نام ریپازیتوری با قوانین GitHub مطابقت دارد

## 🚨 نکات مهم

1. **نام‌های رزرو شده:**
   - برخی نام‌ها توسط GitHub رزرو شده‌اند (مثل `github`, `api`, `www`)
   - نمی‌توانید از این نام‌ها استفاده کنید

2. **نام‌های غیرمجاز:**
   - نمی‌توانید از کاراکترهای خاص استفاده کنید
   - فقط حروف، اعداد و خط تیره (`-`) مجاز است
   - نمی‌توانید با خط تیره شروع یا تمام کنید

3. **تغییر نام:**
   - می‌توانید بعداً نام ریپازیتوری را تغییر دهید
   - اما آدرس GitHub Pages هم تغییر می‌کند

## 🔧 ابزارهای مفید

### GitHub Username Availability Checker:
- [GitHub Username Checker](https://github.com/username) - مستقیماً در GitHub بررسی کنید

### ابزارهای آنلاین:
- [Namechk](https://namechk.com) - بررسی دسترسی نام در پلتفرم‌های مختلف
- [KnowEm](https://knowem.com) - بررسی دسترسی نام

## 💡 پیشنهاد

برای اطمینان:
1. ابتدا نام را در GitHub جستجو کنید
2. اگر نتیجه‌ای نیافتید، نام در دسترس است
3. سریع ریپازیتوری را ایجاد کنید قبل از اینکه کسی دیگر آن را بگیرد

