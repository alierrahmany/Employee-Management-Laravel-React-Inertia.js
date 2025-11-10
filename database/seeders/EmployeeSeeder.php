<?php

namespace Database\Seeders;

use App\Models\Employee;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class EmployeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $employees = [
            [
                'first_name' => 'Jean',
                'last_name' => 'Dupont',
                'email' => 'jean.dupont@entreprise.com',
                'phone' => '+33123456789',
                'department' => 'development', // Utiliser la valeur enum
                'position' => 'Développeur Full Stack',
                'salary' => 45000.00,
                'hire_date' => Carbon::create(2022, 3, 15),
            ],
            [
                'first_name' => 'Marie',
                'last_name' => 'Martin',
                'email' => 'marie.martin@entreprise.com',
                'phone' => '+33123456780',
                'department' => 'rh', // Utiliser la valeur enum
                'position' => 'Responsable RH',
                'salary' => 52000.00,
                'hire_date' => Carbon::create(2021, 6, 10),
            ],
            [
                'first_name' => 'Pierre',
                'last_name' => 'Durand',
                'email' => 'pierre.durand@entreprise.com',
                'phone' => '+33123456781',
                'department' => 'marketing', // Utiliser la valeur enum
                'position' => 'Chef de Projet Marketing',
                'salary' => 48000.00,
                'hire_date' => Carbon::create(2023, 1, 20),
            ],
            [
                'first_name' => 'Sophie',
                'last_name' => 'Leroy',
                'email' => 'sophie.leroy@entreprise.com',
                'phone' => '+33123456782',
                'department' => 'finance', // Utiliser la valeur enum
                'position' => 'Comptable',
                'salary' => 42000.00,
                'hire_date' => Carbon::create(2022, 9, 5),
            ],
            [
                'first_name' => 'Thomas',
                'last_name' => 'Moreau',
                'email' => 'thomas.moreau@entreprise.com',
                'phone' => '+33123456783',
                'department' => 'development', // Utiliser la valeur enum
                'position' => 'Développeur Frontend',
                'salary' => 40000.00,
                'hire_date' => Carbon::create(2023, 5, 12),
            ],
            [
                'first_name' => 'Isabelle',
                'last_name' => 'Petit',
                'email' => 'isabelle.petit@entreprise.com',
                'phone' => '+33123456784',
                'department' => 'sales', // Utiliser la valeur enum
                'position' => 'Commerciale',
                'salary' => 38000.00,
                'hire_date' => Carbon::create(2023, 8, 25),
            ],
            [
                'first_name' => 'Nicolas',
                'last_name' => 'Roux',
                'email' => 'nicolas.roux@entreprise.com',
                'phone' => '+33123456785',
                'department' => 'development', // Utiliser la valeur enum
                'position' => 'Développeur Backend',
                'salary' => 47000.00,
                'hire_date' => Carbon::create(2022, 11, 30),
            ],
            [
                'first_name' => 'Catherine',
                'last_name' => 'Simon',
                'email' => 'catherine.simon@entreprise.com',
                'phone' => '+33123456786',
                'department' => 'management', // Utiliser la valeur enum
                'position' => 'Directrice Générale',
                'salary' => 85000.00,
                'hire_date' => Carbon::create(2020, 2, 1),
            ],
            [
                'first_name' => 'David',
                'last_name' => 'Laurent',
                'email' => 'david.laurent@entreprise.com',
                'phone' => '+33123456787',
                'department' => 'support', // Utiliser la valeur enum
                'position' => 'Technicien Support',
                'salary' => 35000.00,
                'hire_date' => Carbon::create(2023, 3, 18),
            ],
            [
                'first_name' => 'Valérie',
                'last_name' => 'Michel',
                'email' => 'valerie.michel@entreprise.com',
                'phone' => '+33123456788',
                'department' => 'design', // Utiliser la valeur enum
                'position' => 'Designer UI/UX',
                'salary' => 43000.00,
                'hire_date' => Carbon::create(2022, 7, 22),
            ],
        ];

        foreach ($employees as $employee) {
            Employee::create($employee);
        }
    }
}