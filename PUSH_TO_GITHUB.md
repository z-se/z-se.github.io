# دستورات Push به GitHub

## اگر ریپازیتوری را ایجاد کرده‌اید:

این دستورات را در Terminal اجرا کنید:

```bash
# اتصال به ریپازیتوری GitHub
git remote add origin https://github.com/mh/mh.github.io.git

# Push کردن فایل‌ها
git push -u origin main
```

## اگر ریپازیتوری را هنوز ایجاد نکرده‌اید:

### مرحله 1: ایجاد ریپازیتوری در GitHub

1. به [github.com](https://github.com) بروید
2. روی **+** → **New repository** کلیک کنید
3. **Repository name:** `mh.github.io`
4. **Public** را انتخاب کنید
5. **⚠️ مهم:** تیک **Add README** را نزنید
6. روی **Create repository** کلیک کنید

### مرحله 2: Push کردن فایل‌ها

بعد از ایجاد ریپازیتوری، این دستورات را اجرا کنید:

```bash
git remote add origin https://github.com/mh/mh.github.io.git
git push -u origin main
```

### مرحله 3: فعال‌سازی GitHub Pages

1. به ریپازیتوری `mh.github.io` در GitHub بروید
2. **Settings** → **Pages**
3. **Source:** `main` را انتخاب کنید
4. **Save** کنید
5. 2-5 دقیقه صبر کنید
6. به `https://mh.github.io` بروید

## 🔐 اگر از Authentication خواست:

اگر GitHub از شما username/password خواست:

**روش 1: استفاده از Personal Access Token**
1. به GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. دسترسی‌های `repo` را انتخاب کنید
4. Token را کپی کنید
5. وقتی از شما password خواست، Token را وارد کنید

**روش 2: استفاده از GitHub Desktop**
- GitHub Desktop را نصب کنید و از طریق آن push کنید

