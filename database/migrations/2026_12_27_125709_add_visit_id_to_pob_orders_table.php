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
        Schema::table('pob_orders', function (Blueprint $table) {
            $table->foreignId('visit_id')->nullable()->after('doctor_id')->constrained('visits')->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pob_orders', function (Blueprint $table) {
            $table->dropConstrainedForeignId('visit_id');
        });
    }
};
