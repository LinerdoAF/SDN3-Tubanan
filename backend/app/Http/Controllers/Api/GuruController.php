<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Guru;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage; 

class GuruController extends Controller
{
    public function index()
    {
        return response()->json(Guru::all());
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'nama' => 'required',
                'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048'
            ]);

            $imagePath = null;

            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('gurus', 'public');
            }

            $guru = Guru::create([
                'nama' => $request->nama,
                'image' => $imagePath
            ]);

            return response()->json($guru, 201);

        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
{
    $guru = Guru::findOrFail($id);

    if ($guru->image) {
        Storage::disk('public')->delete($guru->image);
    }

    $guru->delete();

    return response()->json(['message' => 'Deleted']);
}

public function update(Request $request, $id)
{
    $guru = Guru::findOrFail($id);

    $request->validate([
        'nama' => 'required',
        'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048'
    ]);

    if ($request->hasFile('image')) {
        if ($guru->image) {
            Storage::disk('public')->delete($guru->image);
        }

        $guru->image = $request->file('image')->store('gurus', 'public');
    }

    $guru->nama = $request->nama;
    $guru->save();

    return response()->json($guru);
}
}