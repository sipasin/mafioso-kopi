<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        $user = $request->user();

        if (!$user) {
            return response()->json([
                'status' => 'error',
                'message' => 'Unauthenticated.'
            ], Response::HTTP_UNAUTHORIZED);
        }

        if (!$user->hasRole($roles)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Unauthorized access. Insufficient role permissions.'
            ], Response::HTTP_FORBIDDEN);
        }

        return $next($request);
    }
}
