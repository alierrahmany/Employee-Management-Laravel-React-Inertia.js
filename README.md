🧱 projet authentification-Laravel-React-Inertia.js


🚀 1. إنشاء المشروع من الصفر

composer create-project laravel/laravel laravel_inertia_react
cd laravel_inertia_react


⚙️ 2. تثبيت Inertia.js + React + Sanctum

composer require inertiajs/inertia-laravel
composer require laravel/sanctum
npm install @inertiajs/react 
npm install react react-dom @vitejs/plugin-react
php artisan inertia:middleware
npm install


🧱 3. إعداد Vite

وبدّلو بهاد الكود:vite.config.js فتح الملف 

import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
    ],
});


⚙️ 4. إعداد Vite

في الملف resources/views/app.blade.php

<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title inertia>Laravel Inertia React</title>

    {{-- Inertia Head --}}
    @inertiaHead

    {{-- Tailwind CSS (اختياري إذا كتستعمله) --}}
    <script src="https://cdn.tailwindcss.com"></script>

    {{-- React + Vite --}}
    @viteReactRefresh
    @vite('resources/js/app.jsx')
</head>
<body class="font-sans antialiased bg-gray-100 text-gray-800">
    @inertia
</body>
</html>


⚡5. نقطة الدخول resources/js/app.jsx

import React from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';

createInertiaApp({
  resolve: (name) => import(`./Pages/${name}`),
  setup({ el, App, props }) {
    const root = createRoot(el);
    root.render(<App {...props} />);
  },
});


🧩 6. إعداد Inertia Middleware

 withMiddleware() وزيد هاد السطر داخلbootstrap/app.php فتح 

 ->withMiddleware(function (Middleware $middleware): void {

    $middleware->web(append: [
        \App\Http\Middleware\HandleInertiaRequests::class,
    ]);

})


🧠 7. Middleware Inertia إنشاء  

php artisan make:middleware HandleInertiaRequests

🎯 HandleInertiaRequests الدور ديال 

Laravel و Inertia.js هو الوسيط الرئيسي بين  middleware هاد

 ديالكReact من السيرفر إلى واجهة(props) يرسل البياناتLaravel هو اللي كيساعد

 class HandleInertiaRequests extends Middleware
{
    // 👇 هادي كتعرف شنو هو الـ view الرئيسي ديال Inertia (عادة app.blade.php)
    public function rootView(Request $request): string
    {
        return 'app'; // هاد 'app' هو resources/views/app.blade.php
    }

    // 👇 هادي كتخلي Inertia يعرف واش كاين تحديث فالأصول (JS/CSS)
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    // 👇 هنا كندوز المعطيات اللي غادي تكون متوفرة فكل صفحات React
    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'auth' => [
                'user' => $request->user(), // باش React يعرف المستخدم اللي داخل
            ],
        ]);
    }
}



php artisan make:controller AuthController
php artisan make:controller Auth/LoginController
php artisan make:controller Auth/RegisterController
php artisan make:controller Auth/LogoutController

php artisan migrate

npm run dev
php artisan serve


🎯 "Laravel\Sanctum\HasApiTokens" not found

🧩 1. ثبّت Laravel Sanctum

composer require laravel/sanctum

🧩 2. نشر إعدادات Sanctum (config + migration)

php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"


# تنظيف الكاش
php artisan config:clear
php artisan route:clear
php artisan view:clear

# تشغيل التطبيق
npm run dev
php artisan serve