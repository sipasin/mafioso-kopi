export type Language = 'id' | 'en';

export interface Translations {
  // Navigation & General
  nav_home: string;
  nav_shop: string;
  nav_origins: string;
  nav_wholesale: string;
  nav_about: string;
  nav_journal: string;
  nav_contact: string;
  nav_menu: string;
  nav_account: string;
  nav_customer_portal: string;
  nav_admin: string;
  nav_cart: string;
  search_placeholder: string;
  search_title: string;
  search_recent: string;
  search_no_results: string;

  // Announcement Bar
  announcement_text: string;
  announcement_cta: string;

  // Hero Section
  hero_badge: string;
  hero_title_1: string;
  hero_title_2: string;
  hero_subtitle: string;
  hero_cta_shop: string;
  hero_cta_wholesale: string;
  hero_cta_story: string;
  hero_stat_origins: string;
  hero_stat_origins_sub: string;
  hero_stat_score: string;
  hero_stat_score_sub: string;
  hero_stat_export: string;
  hero_stat_export_sub: string;
  stat_sca: string;
  stat_direct: string;
  stat_capacity: string;

  // Pillars & Propositions
  pillar_1_title: string;
  pillar_1_desc: string;
  pillar_2_title: string;
  pillar_2_desc: string;
  pillar_3_title: string;
  pillar_3_desc: string;
  pillar_4_title: string;
  pillar_4_desc: string;

  // Featured & Story
  featured_tag: string;
  featured_title: string;
  featured_view_all: string;
  story_badge: string;
  story_title_1: string;
  story_title_2: string;
  story_p1: string;
  story_p2: string;
  story_cta_journey: string;
  story_cta_origins: string;
  best_sellers_title: string;

  // Values & Features
  feature_direct_trade_title: string;
  feature_direct_trade_desc: string;
  feature_cupping_title: string;
  feature_cupping_desc: string;
  feature_vacuum_title: string;
  feature_vacuum_desc: string;
  feature_logistics_title: string;
  feature_logistics_desc: string;

  // Products & Shop
  shop_title: string;
  shop_subtitle: string;
  filter_all: string;
  filter_sumatra: string;
  filter_west_java: string;
  filter_east_java: string;
  filter_bali: string;
  filter_sulawesi: string;
  filter_process: string;
  filter_roast: string;
  filter_in_stock: string;
  filter_max_price: string;
  filter_reset: string;
  filter_active: string;
  filter_results_count: string;
  sort_featured: string;
  sort_price_low: string;
  sort_price_high: string;
  sort_cup_score: string;
  sort_newest: string;
  sort_bestseller: string;
  product_price_per_kg: string;
  product_start_from: string;
  product_add_to_cart: string;
  product_view_details: string;
  product_out_of_stock: string;
  product_low_stock: string;
  product_cup_score: string;
  product_altitude: string;
  product_variety: string;
  product_process: string;
  product_tasting_notes: string;
  product_spec_sheet: string;
  product_moisture: string;
  product_density: string;
  product_screen_size: string;
  product_crop_year: string;
  product_harvest_window: string;
  product_select_packaging: string;
  product_quantity: string;
  product_total_price: string;
  product_related_lots: string;
  product_added_toast: string;

  // Origins & Terroir
  origins_badge: string;
  origins_title: string;
  origins_subtitle: string;
  origins_agronomy_header: string;
  origins_soil_type: string;
  origins_harvest_window: string;
  origins_varietals: string;
  origins_cupping_profile: string;
  origins_view_lots: string;

  // Wholesale & B2B
  wholesale_title: string;
  wholesale_subtitle: string;
  wholesale_pallet_tier: string;
  wholesale_container_tier: string;
  wholesale_request_quote: string;
  wholesale_form_title: string;
  wholesale_roastery_name: string;
  wholesale_contact_person: string;
  wholesale_email: string;
  wholesale_phone: string;
  wholesale_volume_est: string;
  wholesale_notes: string;
  wholesale_submit_btn: string;
  wholesale_success_msg: string;

  // Cart & Checkout
  cart_title: string;
  cart_empty: string;
  cart_empty_sub: string;
  cart_subtotal: string;
  cart_shipping_free: string;
  cart_shipping_away: string;
  cart_checkout_btn: string;
  cart_continue_shopping: string;
  checkout_title: string;
  checkout_step_1: string;
  checkout_step_2: string;
  checkout_step_3: string;
  checkout_step_4: string;
  checkout_step_5: string;
  checkout_step_6: string;
  checkout_stage_1: string;
  checkout_stage_2: string;
  checkout_stage_3: string;
  checkout_stage_4: string;
  checkout_stage_5: string;
  checkout_stage_6: string;
  checkout_pay_now: string;
  checkout_order_summary: string;
  checkout_subtotal: string;
  checkout_discount: string;
  checkout_shipping: string;
  checkout_tax: string;
  checkout_grand_total: string;
  checkout_place_order: string;
  checkout_order_confirmed: string;
  product_dossier: string;
  product_add: string;

  // Journal & Content
  journal_badge: string;
  journal_title: string;
  journal_subtitle: string;
  journal_read_more: string;
  journal_back_to_list: string;

  // About & Manifesto
  about_badge: string;
  about_title: string;
  about_subtitle: string;
  about_pillar_title: string;
  about_lab_title: string;
  about_lab_desc: string;
  about_book_cupping: string;

  // Contact
  contact_badge: string;
  contact_title: string;
  contact_subtitle: string;
  contact_form_title: string;
  contact_name: string;
  contact_email: string;
  contact_subject: string;
  contact_message: string;
  contact_send_btn: string;
  contact_success_msg: string;

  // Menu
  menu_badge: string;
  menu_title: string;
  menu_subtitle: string;

  // Auth & Dashboard
  auth_login_title: string;
  auth_login_subtitle: string;
  auth_email_label: string;
  auth_password_label: string;
  auth_login_btn: string;
  auth_logout_btn: string;
  auth_demo_admin: string;
  auth_demo_customer: string;

  // Footer & Newsletter
  footer_tagline: string;
  footer_hubs: string;
  footer_quick_links: string;
  footer_b2b: string;
  footer_newsletter_title: string;
  footer_newsletter_desc: string;
  footer_newsletter_placeholder: string;
  footer_newsletter_btn: string;
  footer_rights: string;

  // Theme & Language
  theme_dark: string;
  theme_light: string;
}

export const translations: Record<Language, Translations> = {
  id: {
    // Navigasi
    nav_home: 'Beranda',
    nav_shop: 'Katalog Kopi',
    nav_origins: 'Peta Terroir',
    nav_wholesale: 'Grosir & B2B',
    nav_about: 'Tentang Kami',
    nav_journal: 'Jurnal Kopi',
    nav_contact: 'Kontak Sindikat',
    nav_menu: 'Menu Kopi',
    nav_account: 'Akun Portal',
    nav_customer_portal: 'Portal Pelanggan',
    nav_admin: 'Admin ERP',
    nav_cart: 'Keranjang',
    search_placeholder: 'Cari asal kopi, proses, atau aroma...',
    search_title: 'Pencarian Koleksi Biji Kopi',
    search_recent: 'Asal Terpopuler:',
    search_no_results: 'Tidak ada lot kopi yang cocok dengan pencarian.',

    // Announcement Bar
    announcement_text: 'PANEN TERBARU 2026: Lot Anaerobik Aceh Gayo & Bali Kintamani Siap Dikirim.',
    announcement_cta: 'Lihat Lot Spesial →',

    // Hero
    hero_badge: 'Eksklusif Specialty Green Coffee Beans Indonesia',
    hero_title_1: 'BIJI KOPI PILIHAN',
    hero_title_2: 'DARI DATARAN TINGGI NUSANTARA',
    hero_subtitle: 'Kami memasok biji kopi mentah (green coffee beans) kualitas micro-lot dan specialty dari petani dataran tinggi Sumatra, Jawa, Bali, dan Toraja untuk para roaster terbaik dunia.',
    hero_cta_shop: 'Jelajahi Katalog Green Beans',
    hero_cta_wholesale: 'Permintaan Grosir & Karung 60kg',
    hero_cta_story: 'Kisah Sindikat',
    hero_stat_origins: '8+ Wilayah',
    hero_stat_origins_sub: 'Terroir Nusantara Terpilih',
    hero_stat_score: '86.5 - 91+',
    hero_stat_score_sub: 'Skor Cupping Standar SCA',
    hero_stat_export: '100% Direct Trade',
    hero_stat_export_sub: 'Jaminan Ketertelusuran Petani',
    stat_sca: 'Standar Mutu SCA Specialty',
    stat_direct: 'Direct Trade Transparan',
    stat_capacity: 'Kapasitas Pasokan Gudang',

    // Pillars
    pillar_1_title: 'Direct Trade Terverifikasi',
    pillar_1_desc: 'Bekerja sama langsung dengan petani dataran tinggi Indonesia dengan harga yang adil.',
    pillar_2_title: 'SCA Specialty Cupping',
    pillar_2_desc: 'Setiap lot diuji oleh Q-Grader bersertifikat untuk memastikan skor minimal 84+ PTS.',
    pillar_3_title: 'Kemasan GrainPro Hermetik',
    pillar_3_desc: 'Kadar air terjaga 10.5% - 11.5% dalam kemasan kedap udara untuk menjaga kesegaran.',
    pillar_4_title: 'Pasokan B2B & Kontrak Ekspor',
    pillar_4_desc: 'Pengiriman sampel 1kg, karung 60kg, hingga kontainer FCL dengan stabilitas harga.',

    // Featured & Story
    featured_tag: 'Koleksi Pilihan Q-Grader',
    featured_title: 'MICRO-LOT UNGGULAN SINDIKAT',
    featured_view_all: 'Lihat Semua Lot',
    story_badge: 'Filosofi & Asal Usul',
    story_title_1: 'DARI DATARAN TINGGI NUSANTARA',
    story_title_2: 'LANGSUNG KE ROASTERY ANDA',
    story_p1: 'Mafioso Kopi lahir dari dedikasi mendalam untuk mengangkat kopi specialty Indonesia ke panggung dunia. Kami bekerja sama erat dengan para petani di Gayo, Ciwidey, Ijen, hingga Bajawa untuk memastikan setiap ceri kopi dipetik saat matang sempurna.',
    story_p2: 'Melalui transparansi rantai pasok dan kontrol kualitas laboratorium yang ketat, kami menjamin konsistensi rasa, kelembaban yang stabil, dan profil aroma yang memikat untuk setiap batch green coffee beans.',
    story_cta_journey: 'Jelajahi Cerita Lengkap',
    story_cta_origins: 'Peta Terroir Kopi',
    best_sellers_title: 'LOT PALING DIMINATI ROASTER',

    // Fitur
    feature_direct_trade_title: 'Direct Trade Transparan',
    feature_direct_trade_desc: 'Bekerja sama langsung dengan kelompok tani di dataran tinggi dengan harga premium yang adil.',
    feature_cupping_title: 'Penilaian Q-Grader Bersertifikat',
    feature_cupping_desc: 'Setiap lot diuji sensorik secara ketat dengan standar formulir cupping resmi Specialty Coffee Association.',
    feature_vacuum_title: 'Kemasan GrainPro & Vacuum Pack',
    feature_vacuum_desc: 'Menjaga kadar air ideal 10.5% - 11.5% agar kesegaran dan aroma hijau tetap prima selama penyimpanan.',
    feature_logistics_title: 'Ekspedisi & Pengiriman Cepat',
    feature_logistics_desc: 'Tersedia pengiriman sampel 1kg, karung 60kg, hingga kontainer FCL/LCL ke seluruh dunia.',

    // Toko & Katalog
    shop_title: 'Koleksi Green Coffee Beans',
    shop_subtitle: 'Pilih lot micro-lot dengan profil proses washed, natural, anaerobic, hingga honey.',
    filter_all: 'Semua Asal Terroir',
    filter_sumatra: 'Sumatra (Gayo, Mandheling)',
    filter_west_java: 'Jawa Barat (Preanger, Puntang)',
    filter_east_java: 'Jawa Timur (Ijen Plateau)',
    filter_bali: 'Bali (Kintamani Volcano)',
    filter_sulawesi: 'Asal Lain (Toraja, Papua)',
    filter_process: 'Semua Proses Pascapanen',
    filter_roast: 'Tingkat Sangrai',
    filter_in_stock: 'Hanya Stok Tersedia',
    filter_max_price: 'Batas Harga Maksimal',
    filter_reset: 'Reset Filter',
    filter_active: 'Filter Aktif',
    filter_results_count: 'Menampilkan {count} lot green coffee beans',
    sort_featured: 'Unggulan Sindikat',
    sort_price_low: 'Harga: Termurah ke Tertinggi',
    sort_price_high: 'Harga: Tertinggi ke Termurah',
    sort_cup_score: 'Skor Cupping SCA Tertinggi',
    sort_newest: 'Panen Terbaru',
    sort_bestseller: 'Paling Diminati (Best Seller)',
    product_price_per_kg: 'Harga per kg',
    product_start_from: 'Mulai dari',
    product_add_to_cart: '+ Masukkan Keranjang',
    product_view_details: 'Lihat Spesifikasi',
    product_out_of_stock: 'Stok Habis',
    product_low_stock: 'Stok Terbatas',
    product_cup_score: 'Skor SCA',
    product_altitude: 'Ketinggian',
    product_variety: 'Varietas',
    product_process: 'Proses Pascapanen',
    product_tasting_notes: 'Profil Cita Rasa (Tasting Notes)',
    product_spec_sheet: 'Spesifikasi Teknis & Laboratorium',
    product_moisture: 'Kadar Air (Moisture)',
    product_density: 'Densitas Biji',
    product_screen_size: 'Ukuran Screen',
    product_crop_year: 'Tahun Panen',
    product_harvest_window: 'Periode Panen',
    product_select_packaging: 'Pilihan Ukuran Kemasan',
    product_quantity: 'Jumlah',
    product_total_price: 'Total Harga',
    product_related_lots: 'Lot Terkait & Rekomendasi',
    product_added_toast: 'Berhasil ditambahkan ke keranjang pesanan!',

    // Terroir & Origins
    origins_badge: 'Terroir & Iklim Mikro Nusantara',
    origins_title: 'PETA ASAL KOPI INDONESIA',
    origins_subtitle: 'Membentang lebih dari 5.000 km di sepanjang Cincin Api Pasifik, tanah vulkanik Indonesia menghasilkan karakter rasa kopi paling kaya di dunia.',
    origins_agronomy_header: 'Parameter Agronomi & Geografis',
    origins_soil_type: 'Tipe Tanah Vulkanik',
    origins_harvest_window: 'Jadwal Panen Utama',
    origins_varietals: 'Varietas Dominan',
    origins_cupping_profile: 'Karakter Cita Rasa Utama',
    origins_view_lots: 'Lihat Koleksi Biji Kopi Asal Ini →',

    // Wholesale & B2B
    wholesale_title: 'Program Kemitraan Roastery & B2B',
    wholesale_subtitle: 'Solusi pasokan biji kopi skala menengah dan kontainer ekspor dengan kontrak tahunan terkunci.',
    wholesale_pallet_tier: 'Tingkat Palet (300kg - 1.2 Ton)',
    wholesale_container_tier: 'Tingkat Kontainer (19.2 Ton 20ft FCL)',
    wholesale_request_quote: 'Ajukan Alokasi Grosir',
    wholesale_form_title: 'Formulir Pengajuan Sampel & Kontrak Pasokan',
    wholesale_roastery_name: 'Nama Roastery / Perusahaan',
    wholesale_contact_person: 'Nama Penanggung Jawab',
    wholesale_email: 'Email Resmi Bisnis',
    wholesale_phone: 'Nomor Telepon / WhatsApp',
    wholesale_volume_est: 'Estimasi Kebutuhan (kg/bulan)',
    wholesale_notes: 'Catatan Spesifikasi / Asal Kopi yang Diminati',
    wholesale_submit_btn: 'Kirim Pengajuan Kemitraan',
    wholesale_success_msg: 'Permohonan berhasil dikirim. Tim kurator B2B kami akan menghubungi Anda dalam 1x24 jam kerja.',

    // Keranjang & Checkout
    cart_title: 'Keranjang Pembelian',
    cart_empty: 'Keranjang Anda Kosong',
    cart_empty_sub: 'Pilih lot green coffee beans dari katalog untuk memulai pemesanan.',
    cart_subtotal: 'Subtotal Pesanan',
    cart_shipping_free: 'Selamat! Anda berhak atas Bebas Ongkir.',
    cart_shipping_away: 'Tambah Rp {amount} lagi untuk Bebas Ongkir!',
    cart_checkout_btn: 'Lanjut ke Pembayaran Aman (6-Tahap)',
    cart_continue_shopping: 'Kembali Belanja',
    checkout_title: 'Sistem Pembayaran Terenkripsi 6-Tahap',
    checkout_step_1: '1. Informasi Pelanggan',
    checkout_step_2: '2. Alamat Pengiriman',
    checkout_step_3: '3. Metode Ekspedisi',
    checkout_step_4: '4. Metode Pembayaran',
    checkout_step_5: '5. Konfirmasi Pesanan',
    checkout_step_6: '6. Pesanan Selesai',
    checkout_stage_1: 'Pelanggan',
    checkout_stage_2: 'Alamat',
    checkout_stage_3: 'Logistik',
    checkout_stage_4: 'Metode Pembayaran',
    checkout_stage_5: 'Tinjau Pesanan',
    checkout_stage_6: 'Konfirmasi',
    checkout_pay_now: 'Bayar Sekarang',
    checkout_order_summary: 'Ringkasan Muatan Kopi',
    checkout_subtotal: 'Subtotal Biji Kopi',
    checkout_discount: 'Potongan Kupon Promo',
    checkout_shipping: 'Ongkos Kirim Logistik',
    checkout_tax: 'PPN (11%)',
    checkout_grand_total: 'Total Tagihan',
    checkout_place_order: 'Konfirmasi & Bayar Pesanan',
    checkout_order_confirmed: 'Pesanan Anda Telah Diterima!',
    product_dossier: 'Dossier Lengkap',
    product_add: 'Tambah ke Keranjang',

    // Jurnal
    journal_badge: 'Jurnal & Wawasan Agronomi',
    journal_title: 'CATATAN SINDIKAT KOPI',
    journal_subtitle: 'Artikel mendalam seputar riset fermentasi pascapanen, teknik cupping, dan inovasi pemrosesan kopi nusantara.',
    journal_read_more: 'Baca Selengkapnya →',
    journal_back_to_list: '← Kembali ke Daftar Jurnal',

    // Tentang Kami
    about_badge: 'Manifesto & Filosofi Sindikat',
    about_title: 'KODE INTEGRITAS TANPA KOMPROMI',
    about_subtitle: 'Di industri yang sering dipenuhi perantara, Mafioso Kopi beroperasi dengan satu prinsip: kemitraan langsung dengan petani, presisi laboratorium, dan penghormatan pada tanah nusantara.',
    about_pillar_title: 'Tiga Pilar Integritas Kami',
    about_lab_title: 'KUNJUNGI LABORATORIUM SENSORIK KAMI',
    about_lab_desc: 'Roaster, barista, dan praktisi kopi selalu disambut untuk mencicipi langsung lot panen terbaru bersama Q-Grader bersertifikat kami di Jakarta HQ.',
    about_book_cupping: 'Jadwalkan Sesi Cupping →',

    // Kontak
    contact_badge: 'Hubungi Sindikat',
    contact_title: 'KONSULTASI PASOKAN & KANTOR PUSAT',
    contact_subtitle: 'Punya pertanyaan seputar ketersediaan lot, kontrak B2B, atau sampel green beans? Tim kami siap membantu.',
    contact_form_title: 'Kirim Pesan Langsung',
    contact_name: 'Nama Lengkap',
    contact_email: 'Alamat Email',
    contact_subject: 'Subjek Pertanyaan',
    contact_message: 'Pesan / Detail Kebutuhan',
    contact_send_btn: 'Kirim Pesan',
    contact_success_msg: 'Pesan Anda telah diterima. Kami akan segera merespons.',

    // Menu
    menu_badge: 'Roster Kopi & Cupping Bar',
    menu_title: 'MENU KOPI SENSORIK',
    menu_subtitle: 'Daftar sajian espresso, manual brew, dan seasonal micro-lots pilihan di ruang seduh Mafioso Kopi.',

    // Auth & Dashboard
    auth_login_title: 'Portal Akses Sindikat',
    auth_login_subtitle: 'Masuk ke akun Anda untuk mengelola pemesanan, sampel, dan kontrak green coffee beans.',
    auth_email_label: 'Alamat Email Akun',
    auth_password_label: 'Kata Sandi',
    auth_login_btn: 'Masuk ke Portal',
    auth_logout_btn: 'Keluar (Logout)',
    auth_demo_admin: 'Masuk sebagai Admin ERP (Demo)',
    auth_demo_customer: 'Masuk sebagai Klien Roaster (Demo)',

    // Footer & Newsletter
    footer_tagline: 'Beroperasi dengan standar kualitas tanpa kompromi. Menghubungkan petani terbaik Indonesia dengan para roaster visioner di seluruh dunia.',
    footer_hubs: 'JAKARTA • BANDUNG • MEDAN • SURABAYA',
    footer_quick_links: 'Katalog & Asal Terroir',
    footer_b2b: 'Layanan B2B & Portal Klien',
    footer_newsletter_title: 'Laporan Panen & Cupping Eksklusif',
    footer_newsletter_desc: 'Dapatkan laporan rahasia hasil cupping, jadwal kedatangan kontainer, dan reservasi lot perdana langsung di inbox Anda.',
    footer_newsletter_placeholder: 'Masukkan email roastery / bisnis Anda...',
    footer_newsletter_btn: 'Berlangganan',
    footer_rights: 'Hak Cipta Dilindungi. Sindikat Kopi Spesialti Indonesia.',

    // Tema
    theme_dark: 'Mode Gelap (Espresso)',
    theme_light: 'Mode Terang (Parchment)',
  },

  en: {
    // Navigation
    nav_home: 'Home',
    nav_shop: 'Coffee Shop',
    nav_origins: 'Origins Map',
    nav_wholesale: 'Wholesale & B2B',
    nav_about: 'About Syndicate',
    nav_journal: 'Journal',
    nav_contact: 'Contact Syndicate',
    nav_menu: 'Coffee Menu',
    nav_account: 'Client Vault',
    nav_customer_portal: 'Customer Portal',
    nav_admin: 'Admin ERP',
    nav_cart: 'Cart',
    search_placeholder: 'Search origins, processing, tasting notes...',
    search_title: 'Search Coffee Bean Catalogue',
    search_recent: 'Popular Terroirs:',
    search_no_results: 'No coffee lots match your search query.',

    // Announcement Bar
    announcement_text: '2026 HARVEST DISPATCH: Aceh Gayo & Bali Kintamani Anaerobic Micro-Lots Now Available.',
    announcement_cta: 'View Exclusive Lots →',

    // Hero
    hero_badge: 'Indonesian Specialty Green Coffee Bean Supplier',
    hero_title_1: 'UNCOMPROMISED COFFEE',
    hero_title_2: 'FROM INDONESIAN HIGHLANDS',
    hero_subtitle: 'We source and supply rare, single-origin Indonesian specialty green coffee micro-lots directly from Sumatra, Java, Bali, and Toraja highlands for world-class roasters.',
    hero_cta_shop: 'Explore Green Bean Catalog',
    hero_cta_wholesale: 'Wholesale & 60kg Sack Inquiries',
    hero_cta_story: 'Syndicate Story',
    hero_stat_origins: '8+ Terroirs',
    hero_stat_origins_sub: 'Curated Micro-Origins',
    hero_stat_score: '86.5 - 91+',
    hero_stat_score_sub: 'SCA Standard Cupping Scores',
    hero_stat_export: '100% Direct Trade',
    hero_stat_export_sub: 'Verified Farmer Traceability',
    stat_sca: 'SCA Specialty Quality Standard',
    stat_direct: 'Transparent Direct Trade',
    stat_capacity: 'Warehouse Storage Capacity',

    // Pillars
    pillar_1_title: 'Verified Direct Trade',
    pillar_1_desc: 'Direct alliances with Indonesian highland farmer cooperatives at ethical premium rates.',
    pillar_2_title: 'SCA Specialty Cupping',
    pillar_2_desc: 'Every lot is scored by certified Q-Graders to guarantee 84+ PTS Specialty standards.',
    pillar_3_title: 'Hermetic GrainPro Packs',
    pillar_3_desc: 'Moisture preserved strictly at 10.5% - 11.5% in sealed protective liners for peak freshness.',
    pillar_4_title: 'B2B & Export Contracts',
    pillar_4_desc: 'Dispatched from 1kg sample roaster packs, 60kg jute bags, to full 20ft export containers.',

    // Featured & Story
    featured_tag: 'Q-Grader Reserve Selection',
    featured_title: 'SYNDICATE FEATURED MICRO-LOTS',
    featured_view_all: 'View All Lots',
    story_badge: 'Heritage & Origin',
    story_title_1: 'FROM INDONESIAN HIGHLANDS',
    story_title_2: 'DIRECT TO YOUR ROASTERY',
    story_p1: 'Mafioso Kopi was born from an uncompromising mission: to elevate Indonesian specialty coffee micro-lots to the world’s most discerning cupping tables. We partner directly with smallholder coffee cooperatives across Gayo, Ciwidey, Ijen, and Bajawa.',
    story_p2: 'Through full supply chain traceability and strict lab-grade humidity audits, we guarantee flavor stability, uniform green bean density, and unforgettable aromatic profiles in every sack dispatched.',
    story_cta_journey: 'Explore Syndicate Story',
    story_cta_origins: 'Terroir Origins Map',
    best_sellers_title: 'MOST DEMANDED ROASTERY LOTS',

    // Features
    feature_direct_trade_title: 'Transparent Direct Trade',
    feature_direct_trade_desc: 'Partnering directly with highland farmer cooperatives at fair, premium benchmark prices.',
    feature_cupping_title: 'Certified Q-Grader Scoring',
    feature_cupping_desc: 'Every lot is rigorously evaluated using official Specialty Coffee Association cupping protocols.',
    feature_vacuum_title: 'GrainPro & Hermetic Packaging',
    feature_vacuum_desc: 'Securing ideal moisture content (10.5% - 11.5%) to preserve origin notes and green freshness during transit.',
    feature_logistics_title: 'Global Expedited Logistics',
    feature_logistics_desc: 'Fast worldwide dispatch from 1kg cupping sample kits, 60kg jute bags, up to 20ft full containers.',

    // Shop & Catalog
    shop_title: 'Specialty Green Coffee Lots',
    shop_subtitle: 'Browse washed, natural, anaerobic, and honey-processed Indonesian micro-lots.',
    filter_all: 'All Terroir Origins',
    filter_sumatra: 'Sumatra (Gayo, Mandheling)',
    filter_west_java: 'West Java (Preanger, Puntang)',
    filter_east_java: 'East Java (Ijen Plateau)',
    filter_bali: 'Bali (Kintamani Volcano)',
    filter_sulawesi: 'Other Origins (Toraja, Papua)',
    filter_process: 'All Post-Harvest Processes',
    filter_roast: 'Roast Level',
    filter_in_stock: 'In Stock Only',
    filter_max_price: 'Maximum Price Limit',
    filter_reset: 'Reset Filters',
    filter_active: 'Active Filters',
    filter_results_count: 'Displaying {count} green coffee lots',
    sort_featured: 'Syndicate Featured',
    sort_price_low: 'Price: Low to High',
    sort_price_high: 'Price: High to Low',
    sort_cup_score: 'Highest Cupping Score',
    sort_newest: 'Latest Harvest',
    sort_bestseller: 'Most Demanded (Best Seller)',
    product_price_per_kg: 'Price per kg',
    product_start_from: 'Start from',
    product_add_to_cart: '+ Add to Cart',
    product_view_details: 'View Dossier',
    product_out_of_stock: 'Sold Out',
    product_low_stock: 'Low Stock',
    product_cup_score: 'SCA Score',
    product_altitude: 'Altitude',
    product_variety: 'Variety',
    product_process: 'Post-Harvest Process',
    product_tasting_notes: 'Tasting Notes',
    product_spec_sheet: 'Technical & Lab Spec Sheet',
    product_moisture: 'Moisture Content',
    product_density: 'Bean Density',
    product_screen_size: 'Screen Size',
    product_crop_year: 'Crop Year',
    product_harvest_window: 'Harvest Window',
    product_select_packaging: 'Select Packaging Size',
    product_quantity: 'Quantity',
    product_total_price: 'Total Price',
    product_related_lots: 'Related Micro-Lots & Recommendations',
    product_added_toast: 'Successfully added to your dispatch cart!',

    // Terroir & Origins
    origins_badge: 'Indonesian Terroirs & Microclimates',
    origins_title: 'ISLAND ORIGINS MAP',
    origins_subtitle: 'Spanning over 5,000 kilometers along the Pacific Ring of Fire, Indonesia’s volcanic microclimates produce some of the most intricate and celebrated specialty green coffee on the planet.',
    origins_agronomy_header: 'Agronomic & Geographic Parameters',
    origins_soil_type: 'Volcanic Soil Type',
    origins_harvest_window: 'Main Harvest Window',
    origins_varietals: 'Dominant Varietals',
    origins_cupping_profile: 'Signature Cupping Character',
    origins_view_lots: 'View Coffee Lots From This Origin →',

    // Wholesale & B2B
    wholesale_title: 'Roastery Partnership & B2B Supply',
    wholesale_subtitle: 'Volume pallet allotments and annual container contracts with price-lock stability.',
    wholesale_pallet_tier: 'Pallet Allocation (300kg - 1.2 Tons)',
    wholesale_container_tier: 'Full Container Load (19.2 Tons 20ft FCL)',
    wholesale_request_quote: 'Request Wholesale Allocation',
    wholesale_form_title: 'Sample Request & Volume Supply Contract Form',
    wholesale_roastery_name: 'Roastery / Company Name',
    wholesale_contact_person: 'Contact Person Name',
    wholesale_email: 'Official Business Email',
    wholesale_phone: 'Phone Number / WhatsApp',
    wholesale_volume_est: 'Estimated Volume (kg/month)',
    wholesale_notes: 'Specific Notes / Desired Origins',
    wholesale_submit_btn: 'Submit Partnership Application',
    wholesale_success_msg: 'Application received! Our B2B curator team will contact you within 1 business day.',

    // Cart & Checkout
    cart_title: 'Shopping Cart',
    cart_empty: 'Your Cart is Empty',
    cart_empty_sub: 'Select specialty green coffee lots from the catalog to initiate dispatch.',
    cart_subtotal: 'Order Subtotal',
    cart_shipping_free: 'Congratulations! You qualify for Free Domestic Logistics.',
    cart_shipping_away: 'Add Rp {amount} more for Free Logistics!',
    cart_checkout_btn: 'Proceed to Secure 6-Stage Checkout',
    cart_continue_shopping: 'Continue Shopping',
    checkout_title: 'Encrypted 6-Stage Checkout Protocol',
    checkout_step_1: '1. Customer Details',
    checkout_step_2: '2. Shipping Address',
    checkout_step_3: '3. Courier & Method',
    checkout_step_4: '4. Payment Method',
    checkout_step_5: '5. Order Review',
    checkout_step_6: '6. Order Complete',
    checkout_stage_1: 'Identity',
    checkout_stage_2: 'Destination',
    checkout_stage_3: 'Logistics',
    checkout_stage_4: 'Payment',
    checkout_stage_5: 'Review',
    checkout_stage_6: 'Receipt',
    checkout_pay_now: 'Authorize Payment Now',
    checkout_order_summary: 'Cargo Manifest Summary',
    checkout_subtotal: 'Coffee Lots Subtotal',
    checkout_discount: 'Syndicate Voucher Discount',
    checkout_shipping: 'Secured Freight Delivery',
    checkout_tax: 'VAT Tax (11%)',
    checkout_grand_total: 'Total Due',
    checkout_place_order: 'Confirm & Place Order',
    checkout_order_confirmed: 'Your Order Has Been Confirmed!',
    product_dossier: 'Full Dossier',
    product_add: 'Add to Cart',

    // Journal
    journal_badge: 'Journal & Agronomy Insights',
    journal_title: 'COFFEE SYNDICATE DISPATCHES',
    journal_subtitle: 'Deep-dives into post-harvest fermentation chemistry, precision cupping protocols, and origin terroir research.',
    journal_read_more: 'Read Full Article →',
    journal_back_to_list: '← Back to Journal Roster',

    // About
    about_badge: 'Syndicate Manifesto & Creed',
    about_title: 'THE CODE OF INTEGRITY',
    about_subtitle: 'In an industry often clouded by opaque middleman trading, Mafioso Coffee was founded on a single unbreakable vow: direct partnerships, lab precision, and deep reverence for Indonesian soil.',
    about_pillar_title: 'The Three Pillars of Our Code',
    about_lab_title: 'VISIT OUR SENSORY LABORATORY',
    about_lab_desc: 'Roasters, baristas, and coffee professionals are always welcome to cup freshly landed harvest lots with our licensed Q-Graders at our Jakarta HQ.',
    about_book_cupping: 'Book a Cupping Session →',

    // Contact
    contact_badge: 'Contact The Syndicate',
    contact_title: 'SUPPLY CONSULTATION & HEADQUARTERS',
    contact_subtitle: 'Have inquiries regarding green bean allocations, forward contracts, or sample requests? Our team is at your service.',
    contact_form_title: 'Send a Direct Message',
    contact_name: 'Full Name',
    contact_email: 'Email Address',
    contact_subject: 'Inquiry Subject',
    contact_message: 'Message / Lot Requirements',
    contact_send_btn: 'Send Message',
    contact_success_msg: 'Your message has been dispatched. We will respond promptly.',

    // Menu
    menu_badge: 'Roastery & Tasting Roster',
    menu_title: 'SENSORY COFFEE MENU',
    menu_subtitle: 'Featured single-origin espresso, pour-over selections, and seasonal reserve roasts at our cupping bar.',

    // Auth & Dashboard
    auth_login_title: 'Syndicate Access Vault',
    auth_login_subtitle: 'Sign in to access your roastery portal, order history, and forward contracts.',
    auth_email_label: 'Account Email Address',
    auth_password_label: 'Password',
    auth_login_btn: 'Sign In to Portal',
    auth_logout_btn: 'Sign Out (Logout)',
    auth_demo_admin: 'Sign in as ERP Admin (Demo)',
    auth_demo_customer: 'Sign in as Roastery Client (Demo)',

    // Footer & Newsletter
    footer_tagline: 'Operating under an unyielding code of quality. Connecting Indonesia’s finest farmers with discerning global roasters.',
    footer_hubs: 'JAKARTA • BANDUNG • MEDAN • SURABAYA',
    footer_quick_links: 'Catalog & Terroirs',
    footer_b2b: 'B2B & Trade Vault',
    footer_newsletter_title: 'Exclusive Harvest & Cupping Reports',
    footer_newsletter_desc: 'Receive confidential cupping scores, container dispatch schedules, and lot reservations directly in your inbox.',
    footer_newsletter_placeholder: 'Enter roastery or business email...',
    footer_newsletter_btn: 'Subscribe',
    footer_rights: 'All Rights Reserved. Indonesian Specialty Coffee Syndicate.',

    // Theme
    theme_dark: 'Dark Mode (Espresso)',
    theme_light: 'Light Mode (Parchment)',
  },
};
