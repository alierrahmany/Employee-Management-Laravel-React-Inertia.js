import React, { useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function AppLayout({ children, title }) {
    const { url } = usePage();
    const { post } = useForm();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => {
        post('/logout');
    };

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: '🏠', current: url === '/dashboard' },
        
    ];

    return (
        <div className="min-h-screen bg-gray-100">
            <Head title={title} />
            
            {/* Sidebar pour desktop */}
            <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
                <div className="flex-1 flex flex-col min-h-0 bg-indigo-700">
                    <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
                        <div className="flex items-center flex-shrink-0 px-4">
                            <h1 className="text-white text-xl font-bold">Mon Application</h1>
                        </div>
                        <nav className="mt-8 flex-1 px-4 space-y-2">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`group flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                                        item.current
                                            ? 'bg-indigo-800 text-white'
                                            : 'text-indigo-100 hover:bg-indigo-600'
                                    }`}
                                >
                                    <span className="mr-3 text-lg">{item.icon}</span>
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </div>
                    <div className="flex-shrink-0 flex border-t border-indigo-800 p-4">
                        <button
                            onClick={handleLogout}
                            className="flex-shrink-0 w-full group block"
                        >
                            <div className="flex items-center">
                                <div>
                                    <span className="text-sm font-medium text-white group-hover:text-gray-300">
                                        Déconnexion
                                    </span>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="md:pl-64 flex flex-col flex-1">
                {/* Top bar pour mobile */}
                <div className="md:hidden">
                    <div className="flex items-center justify-between bg-indigo-700 px-4 py-2">
                        <h1 className="text-white text-lg font-bold">Mon Application</h1>
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="text-white p-2"
                        >
                            ☰
                        </button>
                    </div>
                </div>

                {/* Sidebar mobile */}
                {sidebarOpen && (
                    <div className="md:hidden">
                        <div className="bg-indigo-700 px-4 py-2 space-y-2">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`block px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                                        item.current
                                            ? 'bg-indigo-800 text-white'
                                            : 'text-indigo-100 hover:bg-indigo-600'
                                    }`}
                                    onClick={() => setSidebarOpen(false)}
                                >
                                    <span className="mr-3">{item.icon}</span>
                                    {item.name}
                                </Link>
                            ))}
                            <button
                                onClick={handleLogout}
                                className="block w-full text-left px-4 py-3 text-sm font-medium text-indigo-100 hover:bg-indigo-600 rounded-lg transition-colors"
                            >
                                Déconnexion
                            </button>
                        </div>
                    </div>
                )}

                {/* Content */}
                <main className="flex-1">
                    <div className="py-6">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}