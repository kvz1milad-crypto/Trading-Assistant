# Trading Assistant — داشبورد مدیریت معاملات

فایل اصلی داشبورد در مسیر `www/index.html` قرار دارد. برنامهٔ دسکتاپ ویندوز با Electron و پوستهٔ اندروید با Capacitor ساخته می‌شود.

## بررسی سورس
```bash
npm install
npm run check
```

## اجرای دسکتاپ
```bash
npm run start:desktop
```

## ساخت نصب‌کننده ویندوز
```bash
npm run build:windows
```
خروجی در پوشهٔ `release` ساخته می‌شود.

## ساخت اندروید
```bash
npm run android:add
npm run cap:sync
npm run android:open
```
برای ساخت خودکار APK آزمایشی، از GitHub Actions گردش‌کار Build Windows and Android installers را اجرا کن.

## نکته‌های مهم
- همگام‌سازی حساب‌های کاربری از Supabase و سیاست‌های RLS استفاده می‌کند.
- کلید سمت کاربر publishable است؛ کلید service_role نباید در کلاینت قرار گیرد.
- چارت TradingView است و اتصال مستقیم MT4/MT5 یا ارسال سفارش بروکر در این بسته پیاده‌سازی نشده است.
- دریافت Actual از Forex Factory ممکن است به CORS یا تغییرات سایت وابسته باشد و تضمین پایداری ندارد.
- فایل‌های EXE و APK پس از اجرای موفق GitHub Actions در بخش Artifacts در دسترس قرار می‌گیرند. APK فعلی debug است و برای انتشار فروشگاهی نیازمند امضای release است.
