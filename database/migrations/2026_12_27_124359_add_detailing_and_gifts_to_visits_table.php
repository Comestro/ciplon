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
        Schema::table('visits', function (Blueprint $table) {
            $table->json('detailing_items')->nullable()->after('samples_given');
            $table->json('input_gifts')->nullable()->after('detailing_items');
            $table->boolean('no_pob')->default(false)->after('input_gifts');
            $table->boolean('no_input')->default(false)->after('no_pob');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('visits', function (Blueprint $table) {
            $table->dropColumn(['detailing_items', 'input_gifts', 'no_pob', 'no_input']);
        });
    }
};
