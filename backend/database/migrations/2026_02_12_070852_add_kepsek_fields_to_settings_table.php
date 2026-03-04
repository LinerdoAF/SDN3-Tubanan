<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
{
    Schema::table('settings', function (Blueprint $table) {
        $table->string('kepala_sekolah_nama')->nullable();
        $table->string('foto_kepala_sekolah')->nullable();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down()
{
    Schema::table('settings', function (Blueprint $table) {
        $table->dropColumn([
            'kepala_sekolah_nama',
            'foto_kepala_sekolah'
        ]);
    });
}

};
