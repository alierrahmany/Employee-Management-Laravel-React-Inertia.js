<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'phone',
        'department',
        'position',
        'salary',
        'hire_date',
    ];

    /**
     * The attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'hire_date' => 'date',
            'salary' => 'decimal:2',
        ];
    }

    /**
     * Get the department options.
     *
     * @return array
     */
    public static function getDepartmentOptions(): array
    {
        return [
            'development' => 'Développement',
            'rh' => 'Ressources Humaines',
            'marketing' => 'Marketing',
            'finance' => 'Finance',
            'sales' => 'Ventes',
            'management' => 'Direction',
            'support' => 'Support Technique',
            'design' => 'Design',
            'production' => 'Production',
            'quality' => 'Qualité',
            'logistics' => 'Logistique',
            'rnd' => 'Recherche et Développement',
        ];
    }

    /**
     * Get the department label.
     *
     * @return string
     */
    public function getDepartmentLabelAttribute(): string
    {
        return self::getDepartmentOptions()[$this->department] ?? $this->department;
    }
}