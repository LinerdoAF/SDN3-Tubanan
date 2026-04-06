<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{

    public function up()
{
    // kosong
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
