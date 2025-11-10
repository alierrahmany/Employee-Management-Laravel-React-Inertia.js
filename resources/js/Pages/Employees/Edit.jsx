import React from 'react';
import { Head, useForm, router, Link } from '@inertiajs/react';
import Layout from '../../Layouts/Layout';

export default function Edit({ employee, departmentOptions }) {
    const { data, setData, processing, errors } = useForm({
        first_name: employee.first_name || '',
        last_name: employee.last_name || '',
        email: employee.email || '',
        phone: employee.phone || '',
        department: employee.department || '',
        position: employee.position || '',
        salary: employee.salary || '',
        hire_date: employee.hire_date ? employee.hire_date.split('T')[0] : '',
    });

    const submit = (e) => {
        e.preventDefault();
        
        // Utiliser POST avec _method PUT pour éviter les problèmes de routing
        router.post(`/employees/${employee.id}`, {
            ...data,
            _method: 'PUT'
        });
    };

    return (
        <Layout>
            <Head title="Modifier l'Employé" />
            
            <div className="px-4 py-6 sm:px-0">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">
                        Modifier l'Employé : {employee.first_name} {employee.last_name}
                    </h1>
                    
                    <form onSubmit={submit} className="bg-white shadow-sm sm:rounded-lg p-6 space-y-6">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div>
                                <label htmlFor="first_name" className="block text-sm font-medium text-gray-700">
                                    Prénom *
                                </label>
                                <input
                                    type="text"
                                    id="first_name"
                                    value={data.first_name}
                                    onChange={e => setData('first_name', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                                {errors.first_name && <p className="text-red-500 text-sm mt-1">{errors.first_name}</p>}
                            </div>

                            <div>
                                <label htmlFor="last_name" className="block text-sm font-medium text-gray-700">
                                    Nom *
                                </label>
                                <input
                                    type="text"
                                    id="last_name"
                                    value={data.last_name}
                                    onChange={e => setData('last_name', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                                {errors.last_name && <p className="text-red-500 text-sm mt-1">{errors.last_name}</p>}
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                                    Téléphone
                                </label>
                                <input
                                    type="text"
                                    id="phone"
                                    value={data.phone}
                                    onChange={e => setData('phone', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                            </div>

                            <div>
                                <label htmlFor="department" className="block text-sm font-medium text-gray-700">
                                    Département *
                                </label>
                                <select
                                    id="department"
                                    value={data.department}
                                    onChange={e => setData('department', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    <option value="">Sélectionnez un département</option>
                                    {Object.entries(departmentOptions).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                                {errors.department && <p className="text-red-500 text-sm mt-1">{errors.department}</p>}
                            </div>

                            <div>
                                <label htmlFor="position" className="block text-sm font-medium text-gray-700">
                                    Poste *
                                </label>
                                <input
                                    type="text"
                                    id="position"
                                    value={data.position}
                                    onChange={e => setData('position', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                                {errors.position && <p className="text-red-500 text-sm mt-1">{errors.position}</p>}
                            </div>

                            <div>
                                <label htmlFor="salary" className="block text-sm font-medium text-gray-700">
                                    Salaire (€) *
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    id="salary"
                                    value={data.salary}
                                    onChange={e => setData('salary', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                                {errors.salary && <p className="text-red-500 text-sm mt-1">{errors.salary}</p>}
                            </div>

                            <div>
                                <label htmlFor="hire_date" className="block text-sm font-medium text-gray-700">
                                    Date d'embauche *
                                </label>
                                <input
                                    type="date"
                                    id="hire_date"
                                    value={data.hire_date}
                                    onChange={e => setData('hire_date', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                                {errors.hire_date && <p className="text-red-500 text-sm mt-1">{errors.hire_date}</p>}
                            </div>
                        </div>

                        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                            <Link
                                href="/employees"
                                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition duration-200"
                            >
                                Annuler
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50 transition duration-200"
                            >
                                {processing ? 'Modification...' : 'Modifier Employé'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}