import React from 'react';
import { Head, Link } from '@inertiajs/react';
import Layout from '../Layouts/Layout';

export default function Dashboard({ totalEmployees, recentEmployees, departmentOptions }) {
    // Calcul des statistiques
    const uniqueDepartments = new Set(recentEmployees.map(emp => emp.department)).size;
    const averageSalary = recentEmployees.length > 0 
        ? (recentEmployees.reduce((acc, emp) => acc + parseFloat(emp.salary), 0) / recentEmployees.length).toFixed(2)
        : 0;

    return (
        <Layout>
            <Head title="Tableau de Bord" />
            
            <div className="space-y-8">
                {/* En-tête */}
                <div className="sm:flex sm:items-center sm:justify-between">
                    <div className="flex-1 min-w-0">
                        <h1 className="text-3xl font-bold leading-9 text-gray-900">Tableau de Bord</h1>
                        <p className="mt-2 text-lg text-gray-600">
                            Vue d'ensemble de votre gestion des employés
                        </p>
                    </div>
                    
                </div>

                {/* Cartes de statistiques */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {/* Carte Total Employés */}
                    <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 group">
                        <div className="p-6">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center group-hover:bg-opacity-30 transition-all duration-300">
                                        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="ml-5 flex-1">
                                    <p className="text-sm font-medium text-indigo-100">Total Employés</p>
                                    <p className="text-3xl font-bold text-white mt-1">{totalEmployees}</p>
                                    <div className="flex items-center mt-2">
                                        <span className="text-xs text-indigo-200 bg-indigo-400 bg-opacity-30 px-2 py-1 rounded-full">
                                            Tous départements
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Carte Départements */}
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 group">
                        <div className="p-6">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center group-hover:bg-opacity-30 transition-all duration-300">
                                        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="ml-5 flex-1">
                                    <p className="text-sm font-medium text-blue-100">Départements</p>
                                    <p className="text-3xl font-bold text-white mt-1">{uniqueDepartments}</p>
                                    <div className="flex items-center mt-2">
                                        <span className="text-xs text-blue-200 bg-blue-400 bg-opacity-30 px-2 py-1 rounded-full">
                                            Actifs
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Carte Salaire Moyen */}
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 group">
                        <div className="p-6">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center group-hover:bg-opacity-30 transition-all duration-300">
                                        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="ml-5 flex-1">
                                    <p className="text-sm font-medium text-purple-100">Salaire Moyen</p>
                                    <p className="text-3xl font-bold text-white mt-1">{averageSalary} €</p>
                                    <div className="flex items-center mt-2">
                                        <span className="text-xs text-purple-200 bg-purple-400 bg-opacity-30 px-2 py-1 rounded-full">
                                            Mensuel
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

               
                
            </div>
        </Layout>
    );
}