<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Sumatra Green Beans', 'description' => 'Gayo, Mandheling, Lintong highland single origins', 'type' => 'product'],
            ['name' => 'Java Highland Green Beans', 'description' => 'Ijen, Preanger, Mount Halu specialty microlots', 'type' => 'product'],
            ['name' => 'Sulawesi & Toraja Green Beans', 'description' => 'Toraja Sapan, Mamasa, Enrekang arabica beans', 'type' => 'product'],
            ['name' => 'Bali & Flores Green Beans', 'description' => 'Kintamani citrus natural and Bajawa volcanic honey lots', 'type' => 'product'],
            ['name' => 'Papua Wild Green Beans', 'description' => 'Wamena and Baliem Valley organic heirloom specimens', 'type' => 'product'],
            ['name' => 'Espresso Based', 'description' => 'Classic and modern espresso coffees', 'type' => 'product'],
            ['name' => 'Manual Brew', 'description' => 'Single origin pour over coffees', 'type' => 'product'],
            ['name' => 'Non-Coffee', 'description' => 'Matcha, Chocolate, and Artisan Teas', 'type' => 'product'],
            ['name' => 'Bakery & Snacks', 'description' => 'Croissants, Pastries, and Finger Foods', 'type' => 'product'],
            ['name' => 'Specialty Roastery Gear & Merch', 'description' => 'GrainPro liners, Cupping Spoons, Moisture Meters & Burlap Sacks', 'type' => 'merch'],
        ];

        foreach ($categories as $cat) {
            Category::firstOrCreate(['name' => $cat['name']], $cat);
        }
    }
}
