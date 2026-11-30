<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Promotion;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PromotionController extends Controller
{
    public function validatePromo(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'code' => 'required|string|max:50',
            'subtotal' => 'nullable|numeric|min:0',
        ]);

        $code = strtoupper(trim($validated['code']));
        $subtotal = (float)($validated['subtotal'] ?? 0);

        // Predefined Syndicate syndicate discount codes or database lookup
        $dbPromo = Promotion::where('code', $code)
            ->where('is_active', true)
            ->first();

        if ($dbPromo) {
            $discountValue = (float)$dbPromo->discount_value;
            $calculatedDiscount = $dbPromo->discount_type === 'percentage'
                ? round($subtotal * ($discountValue / 100), 2)
                : $discountValue;

            return response()->json([
                'status' => 'success',
                'message' => "Promo {$code} applied successfully!",
                'data' => [
                    'code' => $code,
                    'type' => $dbPromo->discount_type,
                    'value' => $discountValue,
                    'discount_amount' => $calculatedDiscount,
                    'description' => $dbPromo->description ?? 'Promotional discount',
                ],
            ]);
        }

        if ($code === 'OMERTA10') {
            $discountAmount = round($subtotal * 0.10, 2);
            return response()->json([
                'status' => 'success',
                'message' => 'Syndicate 10% roastery privilege discount applied!',
                'data' => [
                    'code' => 'OMERTA10',
                    'type' => 'percentage',
                    'value' => 10,
                    'discount_amount' => $discountAmount,
                    'description' => '10% Syndicate Roastery Discount',
                ],
            ]);
        }

        if ($code === 'MAFIA50') {
            $discountAmount = min(50000, $subtotal);
            return response()->json([
                'status' => 'success',
                'message' => 'Rp 50,000 first consignment discount applied!',
                'data' => [
                    'code' => 'MAFIA50',
                    'type' => 'fixed',
                    'value' => 50000,
                    'discount_amount' => $discountAmount,
                    'description' => 'Rp 50.000 First Consignment Discount',
                ],
            ]);
        }

        return response()->json([
            'status' => 'error',
            'message' => 'Invalid or expired promo code. Try OMERTA10 or MAFIA50.',
        ], 422);
    }
}
