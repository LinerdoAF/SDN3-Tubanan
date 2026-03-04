<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
  public function up(): void
{
    Schema::table('achievements', function (Blueprint $table) {
        $table->string('competition')->after('title');
        $table->string('student_name')->after('description');
        $table->string('level')->nullable()->after('student_name');
    });
}

public function down(): void
{
    Schema::table('achievements', function (Blueprint $table) {
        $table->dropColumn(['competition', 'student_name', 'level']);
    });
}
};
