<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use App\Models\Guru;  
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
class SettingController extends Controller
{
   public function index()
{
    $setting = Setting::first();

    if (!$setting) {
        $setting = Setting::create([
            'total_students' => 0,
        ]);
    }

    return response()->json([
        'sambutan' => $setting->sambutan,
        'visi' => $setting->visi,
        'misi' => $setting->misi,
        'npsn' => $setting->npsn,
        'status' => $setting->status,
        'akreditasi' => $setting->akreditasi,
        'tahun_berdiri' => $setting->tahun_berdiri,
        'alamat' => $setting->alamat,
        'kepala_sekolah_nama' => $setting->kepala_sekolah_nama,
        'foto_kepala_sekolah' => $setting->foto_kepala_sekolah,

        // 🔥 INI YANG PENTING
        'total_students' => $setting->total_students,
        'total_teachers' => Guru::count(),
        'total_prestasi' => Post::count(),
    ]);
}

    public function update(Request $request)
    {
        $setting = Setting::first();

        if (!$setting) {
            $setting = new Setting();
        }

        // =========================
        // HANDLE UPLOAD FOTO
        // =========================
        if ($request->hasFile('foto_kepala_sekolah')) {

            $oldPath = trim($setting->foto_kepala_sekolah);

            if (!empty($oldPath) &&
                is_string($oldPath) &&
                Storage::disk('public')->exists($oldPath)) {

                Storage::disk('public')->delete($oldPath);
            }

            $path = $request->file('foto_kepala_sekolah')
                            ->store('kepala_sekolah', 'public');

            $setting->foto_kepala_sekolah = trim($path);
        }

        // =========================
        // DATA PROFIL SEKOLAH
        // =========================
        $setting->sambutan = $request->sambutan;
        $setting->visi = $request->visi;
        $setting->misi = $request->misi;
        $setting->npsn = $request->npsn;
        $setting->status = $request->status;
        $setting->akreditasi = $request->akreditasi;
        $setting->tahun_berdiri = $request->tahun_berdiri;
        $setting->alamat = $request->alamat;
        $setting->kepala_sekolah_nama = $request->kepala_sekolah_nama;

        // =========================
        // 🔥 TAMBAHAN STATS
        // =========================
        $setting->total_students = $request->total_students ?? 0;

        $setting->save();

        return response()->json([
            'message' => 'Pengaturan berhasil diupdate',
            'data' => $setting
        ]);
    }
}