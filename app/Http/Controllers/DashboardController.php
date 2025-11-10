<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function index()
    {
        $totalEmployees = Employee::count();
        $recentEmployees = Employee::latest()->take(5)->get();

        return Inertia::render('Dashboard', [
            'totalEmployees' => $totalEmployees,
            'recentEmployees' => $recentEmployees,
            'departmentOptions' => Employee::getDepartmentOptions(),
            'auth' => [ // ← Ajoutez cette section
                'user' => Auth::user()
            ]
        ]);
    }
}