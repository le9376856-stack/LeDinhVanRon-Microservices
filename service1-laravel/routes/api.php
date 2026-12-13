
<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

Route::get('/users', function () {
    try {
        $users = DB::table('user')
            ->select('id', 'name')
            ->orderBy('id')
            ->get();

        return response()->json($users, 200);

    } catch (\Throwable $e) {
        Log::error('Failed to retrieve users', [
            'exception' => $e,
        ]);

        return response()->json([
            'message' => 'Unable to retrieve users'
        ], 500);
    }
});
