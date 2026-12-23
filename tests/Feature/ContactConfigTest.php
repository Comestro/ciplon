<?php

use App\Models\Setting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

test('public map hides phone numbers when show_contact_number is false', function () {
    Setting::set('company_phone', '+91 99999 00000', 'contact', 'string', true);
    Setting::set('whatsapp_number', '+91 99999 00000', 'contact', 'string', true);

    Config::set('contact.show_contact_number', false);
    Config::set('contact.contact_no', '9302392');

    $map = Setting::getPublicMap();

    expect($map['show_contact_number'])->toBeFalse()
        ->and($map['company_phone'])->toBeNull()
        ->and($map['whatsapp_number'])->toBeNull();
});

test('public map exposes configured contact_no when show_contact_number is true', function () {
    Setting::set('company_phone', '+91 99999 00000', 'contact', 'string', true);
    Setting::set('whatsapp_number', '+91 99999 00000', 'contact', 'string', true);

    Config::set('contact.show_contact_number', true);
    Config::set('contact.contact_no', '9302392');

    $map = Setting::getPublicMap();

    expect($map['show_contact_number'])->toBeTrue()
        ->and($map['company_phone'])->toBe('9302392')
        ->and($map['whatsapp_number'])->toBe('9302392');
});

test('public pages share contact visibility config via inertia props', function () {
    Config::set('contact.show_contact_number', false);
    Config::set('contact.contact_no', '9302392');

    $this->get('/contact')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('company.show_contact_number', false)
            ->where('company.company_phone', null)
            ->where('company.whatsapp_number', null)
        );

    Config::set('contact.show_contact_number', true);

    $this->get('/contact')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('company.show_contact_number', true)
            ->where('company.company_phone', '9302392')
            ->where('company.whatsapp_number', '9302392')
        );
});
