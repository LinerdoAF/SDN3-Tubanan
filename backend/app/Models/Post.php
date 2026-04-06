<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use App\Models\Category;

class Post extends Model
{
    protected $fillable = [
    'title',
    'content',
    'slug',
    'image',
    'category_id',

    // 🔥 INI YANG KURANG
    'event_date',

    'juara',
    'perlombaan',
    'tingkat',
    'pemenang',
];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($post) {
            $post->slug = Str::slug($post->title);
        });
    }

    public function category()
{
    return $this->belongsTo(\App\Models\Category::class);
}

    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }


}