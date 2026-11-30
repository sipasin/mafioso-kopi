<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserProfile;
use App\Services\CacheService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserProfileController extends Controller
{
    public function update(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['status' => 'error', 'message' => 'Unauthorized'], 401);
        }

        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'phone' => 'nullable|string|max:50',
            'address' => 'nullable|string|max:500',
            'avatar' => 'nullable|string|max:255',
        ]);

        if (isset($validated['name']) || isset($validated['phone'])) {
            $user->update(array_filter([
                'name' => $validated['name'] ?? null,
                'phone' => $validated['phone'] ?? null,
            ]));
        }

        if (isset($validated['address']) || isset($validated['avatar'])) {
            UserProfile::updateOrCreate(
                ['user_id' => $user->id],
                array_filter([
                    'address' => $validated['address'] ?? null,
                    'avatar' => $validated['avatar'] ?? null,
                ])
            );
        }

        CacheService::clearCustomerDashboardCache($user->id);

        return response()->json([
            'status' => 'success',
            'message' => 'Profile updated successfully.',
            'data' => $user->fresh(['role', 'profile']),
        ]);
    }
}
