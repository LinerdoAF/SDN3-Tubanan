<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
   public function up(): void
{
    Schema::create('settings', function (Blueprint $table) {
        $table->id();
        $table->text('sambutan')->nullable();
        $table->text('visi')->nullable();
        $table->text('misi')->nullable();
        $table->string('npsn')->nullable();
        $table->string('status')->nullable();
        $table->string('akreditasi')->nullable();
        $table->string('tahun_berdiri')->nullable();
        $table->text('alamat')->nullable();
        $table->string('kepala_sekolah_nama')->nullable();
        $table->string('foto_kepala_sekolah')->nullable();
        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('settings');
    }
};
