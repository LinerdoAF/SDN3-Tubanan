<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $fillable = [
    'sambutan',
    'visi',
    'misi',
    'npsn',
    'status',
    'akreditasi',
    'tahun_berdiri',
    'alamat',
    'kepala_sekolah_nama',
    'foto_kepala_sekolah',
    'total_students',
];
}
