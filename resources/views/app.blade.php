<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    @viteReactRefresh
    @vite('resources/js/app.jsx')
    @inertiaHead
    {{-- Tailwind CSS (اختياري إذا كتستعمله) --}}
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="font-sans antialiased">
    @inertia
</body>
</html>
