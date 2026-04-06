<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
{
    Schema::table('posts', function (Blueprint $table) {
        $table->string('juara')->nullable();
        $table->string('perlombaan')->nullable();
        $table->string('tingkat')->nullable();
        $table->string('pemenang')->nullable();
    });
}

    public function down()
{
    Schema::table('posts', function (Blueprint $table) {
        $table->dropColumn(['juara', 'perlombaan', 'tingkat', 'pemenang']);
    });
}
};
