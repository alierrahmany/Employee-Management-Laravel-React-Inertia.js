import React from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function Dashboard({ user }) {
    const { post } = useForm();

    const handleLogout = () => {
        post('/logout');
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Head title="Dashboard" />
            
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

        </div>
    );
}