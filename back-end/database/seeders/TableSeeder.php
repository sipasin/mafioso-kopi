<?php

namespace Database\Seeders;

use App\Models\Table;
use Illuminate\Database\Seeder;

class TableSeeder extends Seeder
{
    public function run(): void
    {
        for ($i = 1; $i <= 10; $i++) {
            $code = sprintf('T-%02d', $i);
            Table::firstOrCreate(
                ['table_code' => $code],
                [
                    'capacity' => ($i % 3 === 0) ? 6 : 4,
                    'location' => ($i <= 5) ? 'Indoor AC Area' : 'Outdoor Garden Lounge',
                    'status' => 'available',
                ]
            );
        }
    }
}
