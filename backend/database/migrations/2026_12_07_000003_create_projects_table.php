<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Portfolio projects shown in the "Selected work" section.
     */
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 80)->unique();
            $table->string('name', 80);
            $table->string('category', 20)->index();  // Web, Mobile, AI
            $table->string('year', 4);
            $table->string('title', 160);
            $table->text('description');
            $table->json('features');                  // ["Live vehicle map", ...]
            $table->json('stack');                     // ["Next.js", "Laravel", ...]
            $table->string('mockup', 20);              // which code-drawn screen the frontend renders
            $table->json('cover');                     // { variant, seed, palette[3] } for generated artwork
            $table->boolean('is_published')->default(true)->index();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
