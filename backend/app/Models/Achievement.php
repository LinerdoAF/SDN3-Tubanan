<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Achievement extends Model
{
    protected $fillable = [
    'title',
    'competition',
    'student_name',
    'level',
    'date',
];
}
