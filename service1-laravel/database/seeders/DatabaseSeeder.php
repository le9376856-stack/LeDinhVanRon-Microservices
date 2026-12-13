<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            1 => 'Le Dinh Van Ron',
            2 => 'Nguyen Van An',
            3 => 'Tran Thi Binh',
        ];

        foreach ($users as $id => $name) {
            if (!DB::table('user')->where('id', $id)->exists()) {
                DB::table('user')->insert([
                    'id' => $id,
                    'name' => $name,
                    'password' => Hash::make(Str::random(40)),
                ]);
            }
        }
    }
}
