<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Leads are enquiries submitted through the website contact form.
     */
    public function up(): void
    {
        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('email');
            $table->string('company', 120)->nullable();
            $table->string('service', 20)->nullable();   // web, mobile, ai, cloud, design
            $table->string('budget', 40)->nullable();
            $table->text('message');
            $table->string('status', 20)->default('new')->index();
            $table->string('source', 40)->default('contact_form');
            $table->string('ip_address', 45)->nullable(); // kept for spam investigation only
            $table->text('notes')->nullable();            // internal notes from the admin
            $table->timestamps();

            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leads');
    }
};
