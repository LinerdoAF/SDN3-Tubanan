<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SettingController extends Controller
{
    public function index()
{
    $setting = Setting::first();

    if (!$setting) {
        $setting = Setting::create([
            'sambutan' => '',
            'visi' => '',
            'misi' => '',
            'npsn' => '',
            'status' => '',
            'akreditasi' => '',
            'tahun_berdiri' => '',
            'alamat' => '',
            'kepala_sekolah_nama' => '',
            'foto_kepala_sekolah' => '',
        ]);
    }

    return response()->json($setting);
}


   public function update(Request $request)
{
    $setting = Setting::first();

    if (!$setting) {
        $setting = new Setting();
    }

    if ($request->hasFile('foto_kepala_sekolah')) {

    // ambil path lama dan bersihkan
    $oldPath = trim($setting->foto_kepala_sekolah);

    // hapus file lama kalau ada
    if (!empty($oldPath) &&
        is_string($oldPath) &&
        Storage::disk('public')->exists($oldPath)) {

        Storage::disk('public')->delete($oldPath);
    }

    // simpan file baru
    $path = $request->file('foto_kepala_sekolah')
                    ->store('kepala_sekolah', 'public');

    // simpan path baru tanpa spasi/enter
    $setting->foto_kepala_sekolah = trim($path);
}


    $setting->sambutan = $request->sambutan;
    $setting->visi = $request->visi;
    $setting->misi = $request->misi;
    $setting->npsn = $request->npsn;
    $setting->status = $request->status;
    $setting->akreditasi = $request->akreditasi;
    $setting->tahun_berdiri = $request->tahun_berdiri;
    $setting->alamat = $request->alamat;
    $setting->kepala_sekolah_nama = $request->kepala_sekolah_nama;

    $setting->save();

    return response()->json([
        'message' => 'Pengaturan berhasil diupdate',
        'data' => $setting
    ]);
}
}
