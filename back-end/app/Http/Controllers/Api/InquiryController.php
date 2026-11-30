<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Notification;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InquiryController extends Controller
{
    public function wholesale(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'business_name' => 'required|string|max:255',
            'contact_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:50',
            'city' => 'nullable|string|max:100',
            'monthly_volume' => 'nullable|string|max:100',
            'preferred_origins' => 'nullable|array',
            'message' => 'nullable|string|max:1000',
        ]);

        // Create notification for admin
        $admins = User::whereHas('role', function ($q) {
            $q->whereIn('name', ['Super Admin', 'Admin']);
        })->get();

        foreach ($admins as $admin) {
            Notification::create([
                'user_id' => $admin->id,
                'title' => 'New Wholesale B2B Inquiry',
                'message' => "Inquiry from {$validated['business_name']} ({$validated['contact_name']}) for volume: " . ($validated['monthly_volume'] ?? 'Not specified'),
                'type' => 'wholesale_inquiry',
                'is_read' => false,
            ]);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Your wholesale consignment inquiry has been registered. Our Syndicate green coffee specialist will contact you within 24 hours.',
            'data' => $validated,
        ], 201);
    }

    public function contact(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'subject' => 'nullable|string|max:255',
            'message' => 'required|string|max:1000',
        ]);

        $admins = User::whereHas('role', function ($q) {
            $q->whereIn('name', ['Super Admin', 'Admin']);
        })->get();

        foreach ($admins as $admin) {
            Notification::create([
                'user_id' => $admin->id,
                'title' => 'New Contact Message: ' . ($validated['subject'] ?? 'General Inquiry'),
                'message' => "Message from {$validated['name']} ({$validated['email']}): {$validated['message']}",
                'type' => 'contact_message',
                'is_read' => false,
            ]);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Thank you for contacting Mafioso Kopi. We have received your message.',
            'data' => $validated,
        ], 201);
    }
}
