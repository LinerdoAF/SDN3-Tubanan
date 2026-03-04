<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PostController extends Controller
{
   public function index(Request $request)
{
    $query = Post::with('category')->latest();

    // Search
    if ($request->search) {
        $query->where('title', 'like', '%' . $request->search . '%');
    }

    // Filter kategori
    if ($request->category) {
        $query->whereHas('category', function ($q) use ($request) {
            $q->where('slug', $request->category);
        });
    }

    return response()->json(
        $query->get()
    );
}

   public function store(Request $request)
{
    $request->validate([
    'title' => 'required|string|max:255',
    'content' => 'required',
    'category_id' => 'required|exists:categories,id',
    'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048'
    ]);

    $imagePath = null;

    if ($request->hasFile('image')) {
        $imagePath = $request->file('image')->store('posts', 'public');
    }

    $post = Post::create([
    'title' => $request->title,
    'slug' => Str::slug($request->title),
    'content' => $request->content,
    'category_id' => $request->category_id,
    'image' => $imagePath,
]);

    return response()->json($post, 201);
}

public function destroy($id)
{
    $post = Post::findOrFail($id);
    $post->delete();

    return response()->json([
        'message' => 'Post deleted successfully'
    ]);
}

public function update(Request $request, $id)
{
    $post = Post::findOrFail($id);

    $request->validate([
    'title' => 'required|string|max:255',
    'content' => 'required|string',
    'category_id' => 'required|exists:categories,id',
    'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048'
]);

    $post->title = $request->title;
    $post->content = $request->content;
    $post->category_id = $request->category_id;

    // Jika upload gambar baru
    if ($request->hasFile('image')) {

        // Hapus gambar lama jika ada
        if ($post->image && file_exists(public_path($post->image))) {
            unlink(public_path($post->image));
        }

        $file = $request->file('image');
        $filename = time() . '_' . $file->getClientOriginalName();
        $file->move(public_path('uploads/posts'), $filename);

        $post->image = 'uploads/posts/' . $filename;
    }

    $post->save();

    return response()->json([
        'message' => 'Post berhasil diupdate',
        'data' => $post
    ]);
}

public function show($id)
{
    $post = Post::findOrFail($id);
    return response()->json($post);
}

public function showBySlug($slug)
{
    return \App\Models\Post::with(['category'])
        ->where('slug', $slug)
        ->firstOrFail();
}

}