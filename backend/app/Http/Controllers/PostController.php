<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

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

        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required',
            'category_id' => 'required|exists:categories,id',
            'event_date' => 'nullable|date',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',

            // optional prestasi
            'juara' => 'nullable|string',
            'perlombaan' => 'nullable|string',
            'tingkat' => 'nullable|string',
            'pemenang' => 'nullable|string',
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
            'event_date' => $request->event_date,
            'image' => $imagePath,

            // prestasi
            'juara' => $request->juara,
            'perlombaan' => $request->perlombaan,
            'tingkat' => $request->tingkat,
            'pemenang' => $request->pemenang,
        ]);

        return response()->json($post, 201);
    }

    public function show($id)
    {
        return response()->json(
            Post::with('category')->findOrFail($id)
        );
    }

    public function showBySlug($slug)
    {
        return Post::with('category')
            ->where('slug', $slug)
            ->firstOrFail();
    }

    public function update(Request $request, $id)
    {
        $post = Post::findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category_id' => 'required|exists:categories,id',
            'event_date' => 'nullable|date',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',

            // prestasi
            'juara' => 'nullable|string',
            'perlombaan' => 'nullable|string',
            'tingkat' => 'nullable|string',
            'pemenang' => 'nullable|string',
        ]);

        // Update data utama
        $post->title = $request->title;
        $post->slug = Str::slug($request->title);
        $post->content = $request->content;
        $post->category_id = $request->category_id;
        $post->event_date = $request->event_date;

        // prestasi
        $post->juara = $request->juara;
        $post->perlombaan = $request->perlombaan;
        $post->tingkat = $request->tingkat;
        $post->pemenang = $request->pemenang;

        // Update gambar
        if ($request->hasFile('image')) {

            // Hapus gambar lama
            if ($post->image) {
                Storage::disk('public')->delete($post->image);
            }

            $post->image = $request->file('image')->store('posts', 'public');
        }

        $post->save();

        return response()->json([
            'message' => 'Post berhasil diupdate',
            'data' => $post
        ]);
    }

    public function destroy($id)
    {
        $post = Post::findOrFail($id);

        // Hapus gambar
        if ($post->image) {
            Storage::disk('public')->delete($post->image);
        }

        $post->delete();

        return response()->json([
            'message' => 'Post deleted successfully'
        ]);
    }
}