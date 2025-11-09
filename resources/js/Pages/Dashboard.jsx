import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function Dashboard({ user }) {
    const { post } = useForm();

    const handleLogout = () => {
        post('/logout');
    };

    return (
        <AppLayout title="Dashboard">
            <Head title="Dashboard" />
            
            <div className="min-h-screen bg-gray-100">
                {/* Navigation */}
                <nav className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <h1 className="text-xl font-semibold">Dashboard</h1>
                            </div>
                            <div className="flex items-center space-x-4">
                                <span className="text-gray-700">Bonjour, {user.name}</span>
                                <button
                                    onClick={handleLogout}
                                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                                >
                                    Déconnexion
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    <div className="px-4 py-6 sm:px-0">
                        <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 flex items-center justify-center">
                            <div className="text-center">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                    Bienvenue sur votre Dashboard!
                                </h2>
                                <p className="text-gray-600">
                                    Vous êtes connecté en tant que <strong>{user.email}</strong>
                                </p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </AppLayout>
    );
}