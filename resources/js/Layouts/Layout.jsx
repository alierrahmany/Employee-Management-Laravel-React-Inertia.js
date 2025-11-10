import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function Layout({ children }) {
    const { props } = usePage();
    const auth = props.auth || {};
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Fonction pour obtenir le titre de la page actuelle
    const getPageTitle = () => {
        const path = window.location.pathname;
        if (path === '/dashboard') return 'Tableau de Bord';
        if (path === '/employees') return 'Gestion des Employés';
        if (path.includes('/employees/create')) return 'Nouvel Employé';
        if (path.includes('/employees/edit')) return 'Modifier Employé';
        return 'Tableau de Bord';
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Sidebar pour mobile */}
            {sidebarOpen && (
                <div className="fixed inset-0 flex z-50 md:hidden">
                    <div 
                        className="fixed inset-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm transition-opacity duration-300"
                        onClick={() => setSidebarOpen(false)}
                    ></div>
                    <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white transform transition-transform duration-300 ease-in-out">
                        <div className="absolute top-0 right-0 -mr-12 pt-4">
                            <button
                                type="button"
                                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full bg-white bg-opacity-10 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 hover:bg-opacity-20 transition-all duration-200"
                                onClick={() => setSidebarOpen(false)}
                            >
                                <span className="sr-only">Fermer la sidebar</span>
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="flex-1 h-0 pt-8 pb-4 overflow-y-auto">
                            <div className="flex-shrink-0 flex items-center px-6 mb-8">
                                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg mr-3">
                                    <span className="text-white font-bold text-lg">🏢</span>
                                </div>
                                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                                    Gestion Employés
                                </h1>
                            </div>
                            <nav className="mt-5 px-4 space-y-2">
                                <Link
                                    href="/dashboard"
                                    className="group flex items-center px-4 py-3 text-base font-medium rounded-xl text-gray-600 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-gray-900 border border-transparent hover:border-indigo-100 transition-all duration-200"
                                >
                                    <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center mr-4 group-hover:from-indigo-100 group-hover:to-purple-100 transition-all duration-200">
                                        <svg className="w-5 h-5 text-gray-500 group-hover:text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                                        </svg>
                                    </div>
                                    Dashboard
                                </Link>
                                <Link
                                    href="/employees"
                                    className="group flex items-center px-4 py-3 text-base font-medium rounded-xl text-gray-600 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-gray-900 border border-transparent hover:border-indigo-100 transition-all duration-200"
                                >
                                    <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center mr-4 group-hover:from-indigo-100 group-hover:to-purple-100 transition-all duration-200">
                                        <svg className="w-5 h-5 text-gray-500 group-hover:text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                        </svg>
                                    </div>
                                    Employés
                                </Link>
                            </nav>
                        </div>
                        {/* Section utilisateur dans la sidebar mobile */}
                        {auth.user && (
                            <div className="flex-shrink-0 flex border-t border-gray-200 p-6 bg-gradient-to-r from-gray-50 to-gray-100">
                                <div className="flex items-center">
                                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-semibold shadow-lg mr-4">
                                        👋
                                    </div>
                                    <div>
                                        <div className="text-base font-semibold text-gray-800">{auth.user.name}</div>
                                        <div className="text-sm text-gray-600">{auth.user.email}</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Sidebar pour desktop */}
            <div className="hidden md:flex md:w-72 md:flex-col md:fixed md:inset-y-0">
                <div className="flex-1 flex flex-col min-h-0 border-r border-gray-200 bg-white shadow-xl">
                    <div className="flex-1 flex flex-col pt-8 pb-4 overflow-y-auto">
                        <div className="flex items-center flex-shrink-0 px-6 mb-8">
                            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg mr-4">
                                <span className="text-white font-bold text-xl">🏢</span>
                            </div>
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                                Gestion Employés
                            </h1>
                        </div>
                        <nav className="mt-5 flex-1 px-4 space-y-2">
                            <Link
                                href="/dashboard"
                                className="group flex items-center px-4 py-4 text-sm font-medium rounded-2xl text-gray-600 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-gray-900 border border-transparent hover:border-indigo-100 transition-all duration-200"
                            >
                                <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center mr-4 group-hover:from-indigo-100 group-hover:to-purple-100 transition-all duration-200">
                                    <svg className="w-5 h-5 text-gray-500 group-hover:text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                                    </svg>
                                </div>
                                Dashboard
                            </Link>
                            <Link
                                href="/employees"
                                className="group flex items-center px-4 py-4 text-sm font-medium rounded-2xl text-gray-600 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-gray-900 border border-transparent hover:border-indigo-100 transition-all duration-200"
                            >
                                <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center mr-4 group-hover:from-indigo-100 group-hover:to-purple-100 transition-all duration-200">
                                    <svg className="w-5 h-5 text-gray-500 group-hover:text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                    </svg>
                                </div>
                                Employés
                            </Link>
                        </nav>
                    </div>
                    {/* Section utilisateur dans la sidebar desktop */}
                    {auth.user && (
                        <div className="flex-shrink-0 flex border-t border-gray-200 p-6 bg-gradient-to-r from-gray-50 to-gray-100">
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center text-white font-semibold shadow-lg mr-4">
                                    👋
                                </div>
                                <div>
                                    <div className="text-base font-semibold text-gray-800">{auth.user.name}</div>
                                    <div className="text-sm text-gray-600">{auth.user.email}</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Main content */}
            <div className="md:pl-72 flex flex-col flex-1">
                {/* Top navigation */}
                <div className="bg-white shadow-lg border-b border-gray-200 backdrop-blur-sm bg-white/95">
                    <div className="flex justify-between h-20">
                        <div className="flex items-center md:hidden">
                            <button
                                type="button"
                                className="px-6 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 md:hidden h-20 flex items-center hover:bg-gray-50 transition-colors duration-200"
                                onClick={() => setSidebarOpen(true)}
                            >
                                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                        <div className="flex-1 flex justify-between px-6 md:px-8">
                            <div className="flex-1 flex items-center">
                                <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                                    {getPageTitle()}
                                </h2>
                            </div>
                            <div className="flex items-center space-x-4">
                                {/* Bouton de déconnexion */}
                                {auth.user && (
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        className="bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 px-6 py-3 rounded-xl transition-all duration-200 flex items-center shadow-sm hover:shadow-md border border-gray-300 hover:border-gray-400 transform hover:scale-105"
                                    >
                                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                        </svg>
                                        Déconnexion
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main content area */}
                <main className="flex-1">
                    <div className="py-8">
                        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-10">
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}