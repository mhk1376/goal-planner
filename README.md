# برنامه‌ریز هدف - نسخه وب

نسخه تحت وب از برنامه‌ریز هدف با React + TypeScript + Vite

## ویژگی‌ها

- ✅ مدیریت اهداف در سه بازه زمانی: کوتاه‌مدت، میان‌مدت، بلندمدت
- ✅ پروژه‌ها برای هر هدف
- ✅ وظایف با اولویت (کم/متوسط/بالا) و تاریخ مهلت
- ✅ پیشرفت بصری (دایره‌ای برای اهداف، خطی برای پروژه/وظایف)
- ✅ دارک/لایت مود
- ✅ ذخیره‌سازی در localStorage (آفلاین کار می‌کند)
- ✅ RTL کامل و پشتیبانی از فارسی
- ✅ PWA ready (قابل نصب روی موبایل/دسکتاپ)

## نصب و اجرا

```bash
cd web
npm install
npm run dev
```

سپس در مرورگر باز کنید: `http://localhost:5173`

## بیلد برای تولید (Production)

```bash
npm run build
```

خروجی در پوشه `dist/` قرار می‌گیرد که می‌توانید روی هر هاست استاتیک آپلود کنید:
- Netlify
- Vercel
- GitHub Pages
- هاست اشتراکی (FTP)
- Nginx/Apache

## پیش‌نمایش بیلد

```bash
npm run preview
```

## استقرار روی هاست اشتراکی

1. `npm run build` را اجرا کنید
2. محتویات پوشه `dist/` را در `public_html` یا پوشه روت هاست آپلود کنید
3. فایل `.htaccess` (برای Apache) یا config Nginx برای SPA routing اضافه کنید:

### Apache (.htaccess)
```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

### Nginx
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

## تکنولوژی‌ها

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool & Dev Server
- **CSS Variables** - Theming (Dark/Light mode)
- **localStorage** - Data Persistence
- **CSS Grid/Flexbox** - Responsive Layout

## ساختار پروژه

```
web/
├── public/
│   └── vite.svg          # Favicon
├── src/
│   ├── main.tsx          # Entry point
│   ├── App.tsx           # Main component
│   ├── styles.css        # Global styles
│   ├── types.ts          # TypeScript types
│   ├── storage.ts        # localStorage operations
│   └── components/       # React components
│       ├── Header.tsx
│       ├── GoalCard.tsx
│       ├── GoalFormModal.tsx
│       ├── ProjectCard.tsx
│       ├── ProjectFormModal.tsx
│       ├── TaskCard.tsx
│       ├── TaskFormModal.tsx
│       ├── EmptyState.tsx
│       ├── ProgressCircle.tsx
│       ├── ProgressBar.tsx
│       ├── ThemeToggle.tsx
│       └── ConfirmDialog.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## مجوز

MIT