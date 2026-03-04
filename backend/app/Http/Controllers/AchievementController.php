<?php

namespace App\Http\Controllers;

use App\Models\Achievement;
use Illuminate\Http\Request;


class AchievementController extends Controller
{
    public function index()
    {
        return response()->json(Achievement::latest()->get());
    }

    public function store(Request $request)
{

     dd($request->all()); // ← TAMBAHKAN DI SINI

    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'competition' => 'required|string|max:255',
        'student_name' => 'required|string|max:255',
        'level' => 'nullable|string|max:255',
        'date' => 'required|date',

    ]);

    if ($request->hasFile('image')) {
        $validated['image'] = $request->file('image')->store('achievements', 'public');
    }

    $achievement = Achievement::create($validated);

    return response()->json($achievement, 201);
}

public function update(Request $request, Achievement $achievement)
{
    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'competition' => 'required|string|max:255',
        'student_name' => 'required|string|max:255',
        'level' => 'nullable|string|max:255',
        'date' => 'required|date',

    ]);

    if ($request->hasFile('image')) {
        $validated['image'] = $request->file('image')->store('achievements', 'public');
    }

    $achievement->update($validated);

    return response()->json($achievement);
}


}
