<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $sumatraCat = Category::where('name', 'Sumatra Green Beans')->first();
        $javaCat = Category::where('name', 'Java Highland Green Beans')->first();
        $sulawesiCat = Category::where('name', 'Sulawesi & Toraja Green Beans')->first();
        $baliCat = Category::where('name', 'Bali & Flores Green Beans')->first();
        $papuaCat = Category::where('name', 'Papua Wild Green Beans')->first();
        $merchCat = Category::where('name', 'Specialty Roastery Gear & Merch')->first();
        $espressoCat = Category::where('name', 'Espresso Based')->first();
        $manualCat = Category::where('name', 'Manual Brew')->first();

        $products = [
            [
                'category_id' => $sumatraCat?->id,
                'name' => 'Gayo Highland Washed',
                'description' => 'Gayo Highland Washed comes from high-elevation family farms surrounding Lake Laut Tawar in Central Aceh. Expertly depulped and cold-fermented for 36 hours before being dried on raised parabolic beds. Remarkable balance with bright mandarin citrus and silky cocoa finish.',
                'price' => 125000.00,
                'image' => '/images/products/gayo.png',
                'is_available' => true,
            ],
            [
                'category_id' => $sumatraCat?->id,
                'name' => 'Mandheling Reserve',
                'description' => 'Iconic heavy body, earthy cedar nuances, and lush tobacco syrup sweetness. Produced via traditional wet-hulling (Giling Basah) in Dolok Sanggul, North Sumatra.',
                'price' => 135000.00,
                'image' => '/images/products/mandheling.png',
                'is_available' => true,
            ],
            [
                'category_id' => $sulawesiCat?->id,
                'name' => 'Toraja Sapan Specialty',
                'description' => 'Cultivated at 1,800 – 2,100 MASL in Northern Toraja. Elegant ripe peach acidity, aromatic white ginger blossoms, and caramelized brown sugar sweetness.',
                'price' => 165000.00,
                'image' => '/images/products/toraja.png',
                'is_available' => true,
            ],
            [
                'category_id' => $baliCat?->id,
                'name' => 'Bali Kintamani Citrus Natural',
                'description' => 'Grown in shade beneath tangerine orchards on the slopes of Mount Batur. Sun-dried full natural process yielding intense passion fruit, orange blossom, and brown sugar.',
                'price' => 145000.00,
                'image' => '/images/products/kintamani.png',
                'is_available' => true,
            ],
            [
                'category_id' => $baliCat?->id,
                'name' => 'Flores Bajawa Volcanic Honey',
                'description' => 'Cultivated in rich mineral volcanic soil around Mount Inerie. Yellow honey processing preserves juicy red apple, sweet macadamia nut, and smooth milk chocolate.',
                'price' => 150000.00,
                'image' => '/images/products/bajawa.png',
                'is_available' => true,
            ],
            [
                'category_id' => $javaCat?->id,
                'name' => 'Java Ijen Anaerobic Natural',
                'description' => 'Experimental micro-lot subjected to 72 hours of oxygen-free tank fermentation. Explosive tropical pineapple, strawberry wine, and rich rum raisin sweetness.',
                'price' => 180000.00,
                'image' => '/images/products/ijen.png',
                'is_available' => true,
            ],
            [
                'category_id' => $papuaCat?->id,
                'name' => 'Papua Wamena Wild Organic',
                'description' => 'Ancient Typica trees growing wild without synthetic inputs in the high Baliem Valley. Herbal lemon balm aroma, cane sugar sweetness, and vibrant mountain blackberry.',
                'price' => 175000.00,
                'image' => '/images/products/wamena.png',
                'is_available' => true,
            ],
            [
                'category_id' => $merchCat?->id,
                'name' => 'GrainPro Hermetic Bag 60kg Liner',
                'description' => 'Multi-layer ultra-hermetic preservation liner protecting green coffee freshness, humidity, and volatile aromatic compounds during long transit.',
                'price' => 45000.00,
                'image' => '/images/products/grainpro.png',
                'is_available' => true,
            ],
            [
                'category_id' => $espressoCat?->id,
                'name' => 'Kopi Susu Mafioso',
                'description' => 'Signature palm sugar iced coffee with rich espresso and creamy milk.',
                'price' => 28000.00,
                'image' => '/images/products/kopi_susu_mafioso.webp',
                'is_available' => true,
            ],
        ];

        foreach ($products as $prod) {
            Product::firstOrCreate(['name' => $prod['name']], $prod);
        }
    }
}
