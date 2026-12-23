<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Public Contact Number Configuration
    |--------------------------------------------------------------------------
    |
    | Controls whether the corporate contact phone number is displayed across
    | the public website and shared company data, and sets the number itself.
    |
    */

    'show_contact_number' => filter_var(env('SHOW_CONTACT_NUMBER', false), FILTER_VALIDATE_BOOLEAN),

    'contact_no' => (string) env('CONTACT_NO', '+91 88939 57588'),

];
