<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactMessageRequest;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;

class ContactController extends Controller
{
    /**
     * Accept a contact form submission from the React storefront.
     */
    public function store(ContactMessageRequest $request): JsonResponse
    {
        $payload = $request->safe()->only(['name', 'email', 'message']);

        $message = ContactMessage::create($payload);

        Log::info('Contact form saved', [
            'id' => $message->id,
            'email' => $payload['email'],
        ]);

        return response()->json([
            'message' => 'Thanks for the note—we read them between rushes and usually ping back within a day.',
        ], 201);
    }
}
