<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage; 
class GalleryController extends Controller
{
    public function index()
    {
        return response()->json(Gallery::latest()->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpg,jpeg,png|max:2048'
        ]);

        $file = $request->file('image');
        $path = $file->store('gallery', 'public');

        $gallery = Gallery::create([
            'title' => $request->title,
            'image' => $path
        ]);

        return response()->json($gallery);
    }

    public function destroy($id)
{
    $gallery = Gallery::findOrFail($id);

    
   Storage::disk('public')->delete($gallery->image);

  
    $gallery->delete();

    return response()->json([
        'message' => 'deleted'
    ]);
}
}