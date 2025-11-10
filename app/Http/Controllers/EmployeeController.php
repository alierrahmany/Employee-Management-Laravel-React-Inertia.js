<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;

class EmployeeController extends Controller
{
    public function index()
    {
        $employees = Employee::latest()->get();
        
        return Inertia::render('Employees/Index', [
            'employees' => $employees,
            'departmentOptions' => Employee::getDepartmentOptions(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Employees/Create', [
            'departmentOptions' => Employee::getDepartmentOptions(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|unique:employees',
            'phone' => 'nullable|string|max:20',
            'department' => 'required|in:' . implode(',', array_keys(Employee::getDepartmentOptions())),
            'position' => 'required|string|max:255',
            'salary' => 'required|numeric|min:0',
            'hire_date' => 'required|date',
        ]);

        Employee::create($validated);

        return redirect()->route('employees.index')->with('success', 'Employé créé avec succès.');
    }

    public function edit(Employee $employee)
    {
        return Inertia::render('Employees/Edit', [
            'employee' => $employee,
            'departmentOptions' => Employee::getDepartmentOptions(),
        ]);
    }

    public function update(Request $request, Employee $employee)
    {
        $validated = $request->validate([
            'first_name' => 'string|max:255',
            'last_name' => 'string|max:255',
            'email' => 'email|unique:employees,email,' . $employee->id,
            'phone' => 'nullable|string|max:20',
            'department' => 'in:' . implode(',', array_keys(Employee::getDepartmentOptions())),
            'position' => 'string|max:255',
            'salary' => 'numeric|min:0',
            'hire_date' => 'date',
        ]);

        $employee->update($validated);

        return redirect()->route('employees.index')->with('success', 'Employé modifié avec succès.');
    }

    public function destroy(Employee $employee)
    {
        $employee->delete();

        return redirect()->route('employees.index')->with('success', 'Employé supprimé avec succès.');
    }

  
}