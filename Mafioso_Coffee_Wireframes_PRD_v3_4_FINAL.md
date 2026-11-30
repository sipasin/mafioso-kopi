# Mafioso Coffee — Master Wireframes v3.4 FINAL (100% PRD-Aligned)

Dokumen ini berisi gabungan seluruh *low-fidelity text-wireframe* untuk platform e-commerce B2B & B2C Mafioso Coffee, dirancang berdasarkan struktur Information Architecture dan spesifikasi pada Product Requirements Document (PRD).

**Status:** FINAL — PRD Coverage 100% pada level wireframe/UX specification.

**v3.2 Final Consistency Patch:** menyelaraskan seluruh order-status timeline dengan status `Processing`, melengkapi Dashboard KPI sesuai PRD, dan memperjelas admin navigation/authorization untuk tepat enam role PRD tanpa role tambahan implisit.

**v3.3 Patch (hasil audit ulang terhadap PRD):**
1. Checkout (§6, §19) diperjelas mengikuti persis 6 tahap PRD §28 — Customer Info → Shipping Address → Shipping Method → Payment → Review → **Order Confirmation** — dengan Order Confirmation ditandai eksplisit sebagai *completion state* (Step 6), bukan step interaktif bernomor pada progress-bar.
2. Referensi origin pada halaman B2B, About, dan Origins Listing (§4, §10, §34) diselaraskan dengan IA PRD §8: **West Java, East Java, Sumatra, Bali, Other Origins** — "Sulawesi" dikategorikan sebagai bagian dari "Other Origins", bukan origin utama tersendiri.

**v3.4 PRD Alignment Patch:**
1. Menambahkan alur email verification lengkap setelah registrasi: pending, resend, expired/invalid link, already verified, dan success state (§26).
2. Menyamakan empat kategori breakpoint dengan PRD §51: Mobile `<640px`, Tablet `640–1023px`, Desktop `1024–1440px`, dan Large Desktop `>1440px` (§49).
3. Melengkapi filter katalog dengan seluruh lima kelompok origin PRD dan memisahkan origin group dari region pada tabel admin (§2, §13).
4. Menambahkan origin metadata pada Hero dan field pengelolaannya pada Homepage CMS (§1, §45).
5. Menyamakan scroll reveal, button interaction, page transition, timing tokens, dan page-load sequence dengan PRD §42–49 (§50).
6. Menampilkan optional Announcement CTA beserta pengaturan label/URL dan mendokumentasikan empty state khusus Featured Green Beans (§1, §45).
7. Memperbarui requirement-to-wireframe traceability dan Definition of Wireframe Done agar seluruh penyesuaian dapat diverifikasi (§57–58).

Dokumen ini merupakan master low-fidelity wireframe untuk seluruh scope MVP Mafioso Coffee. Setiap requirement UI/UX pada PRD dipetakan ke halaman, state, interaction annotation, responsive rule, atau admin flow yang eksplisit. Technical requirements yang tidak berbentuk layar (security, API validation, indexing, Core Web Vitals) dicatat sebagai implementation annotations agar tetap traceable tanpa dipaksakan menjadi elemen visual.

---

## 1. Landing Page (Beranda)
Memberikan premium brand experience dengan informasi yang terstruktur.

```text
======================================================================
[ Announcement Bar ] NEW ARRIVAL — Fresh Indonesian Specialty... [ Shop New Arrivals ] [ X ]
======================================================================
[LOGO: MAFIOSO]    Shop   Origins   B2B   About   Journal    [🔍] [👤] [🛒]
----------------------------------------------------------------------
|                                                                    |
|                           INDONESIAN                               |
|                           SPECIALTY                                |
|                          GREEN COFFEE                              |
|                                                                    |
|          Curated green beans from exceptional origins.             |
|                                                                    |
|           [ Explore Green Beans ]   [ Wholesale Inquiry ]          |
|                                                                    |
|          Origin: Sumatra, Aceh Gayo · 1,500–1,700 MASL            |
|          (metadata berasal dari origin/lot yang benar-benar valid) |
|                                                                    |
|  (Background: High-quality cinematic video/image with parallax)    |
----------------------------------------------------------------------
|                                                                    |
|            Coffee begins long before the roast.                    |
|                                                                    |
|            We work with exceptional Indonesian origins             |
|            to bring traceable green coffee to roasters             |
|            who care about quality.                                 |
|                                                                    |
----------------------------------------------------------------------
| FEATURED GREEN BEANS                                  [View All]   |
|                                                                    |
|  [ Image ]        [ Image ]        [ Image ]        [ Image ]      |
|  ACEH GAYO        BALI KINTAMANI   TORAJA SAPAN     JAVA PREANGER  |
|  Washed           Natural          Wet Hulled       Honey          |
|  1500–1700 MASL   1200–1500 MASL  1400–1800 MASL  1300–1600 MASL |
|  Grade 1          Grade 1          Grade 1          Grade 1        |
|  Choc/Citrus      Berry/Floral     Spice/Cocoa      Caramel/Apple  |
|  Rp xxx/kg        Rp xxx/kg        Rp xxx/kg        Rp xxx/kg      |
|  [In Stock]       [Low Stock]      [In Stock]       [In Stock]     |
|  [View Coffee]    [View Coffee]    [View Coffee]    [View Coffee]  |
----------------------------------------------------------------------
| COFFEE PROCESS                                                     |
| Understand how process shapes flavor.                              |
|                                                                     |
| [ Washed ] [ Honey ] [ Natural ] [ Anaerobic ] [ Wet Hulled ]       |
|   (tab aktif: Washed — content crossfade, tanpa reload halaman)    |
|                                                                     |
|  WASHED PROCESS                                                    |
|  Clean, bright, and articulate acidity.                            |
|  Best for: filter brewing, light roast.                            |
|                                                                     |
|  RELATED COFFEES                                                   |
|  [ Card ]        [ Card ]        [ Card ]                          |
|  (list otomatis update sesuai tab yang dipilih)                    |
----------------------------------------------------------------------
| QUALITY WITHOUT COMPROMISE                                         |
|                                                                     |
|  - Curated Lots          - Traceability                            |
|  - Quality Control       - Responsible Sourcing                    |
|  - Consistent Supply                                               |
----------------------------------------------------------------------
| [ LARGE ORIGIN MAP / IMAGE ]    | FROM INDONESIA                   |
|                                 |                                  |
|                                 | Coffee grown across              |
|                                 | extraordinary landscapes.        |
|                                 | [ Explore Origins ]              |
----------------------------------------------------------------------
| TRACEABILITY TIMELINE                                              |
| Farm --> Harvest --> Processing --> QC --> Mafioso --> Roaster     |
----------------------------------------------------------------------
| B2B / WHOLESALE                                                    |
| Looking for reliable Indonesian green coffee supply?               |
| [ Talk to Our Team ]  [ Request Wholesale Pricing ]                |
----------------------------------------------------------------------
| FROM THE JOURNAL                                        [View All] |
|                                                                     |
| [ Image ]              [ Image ]              [ Image ]            |
| PROCESSING             ORIGINS                GUIDE                |
| Washed vs Natural      Inside West Java        5 Things to Know    |
| 19 Aug · 12 min        17 Aug · 6 min          15 Aug · 8 min      |
| [ Read Article ]       [ Read Article ]        [ Read Article ]    |
----------------------------------------------------------------------
| STAY IN THE LOOP                                                   |
| New arrivals. Origin stories. Wholesale availability.              |
|                                                                     |
| [ Email Address_____________ ]   [ Subscribe ]                     |
| By subscribing you agree to our Privacy Policy.                    |
|                                                                     |
| *Success:*  [✓] You're on the list! Check your inbox to confirm.   |
| *Error:*    [!] This email is already subscribed. / Invalid email. |
----------------------------------------------------------------------
| FOOTER                                                             |
| MAFIOSO COFFEE          | Customer          | Follow Us            |
| Shop                    | Shipping          | [Instagram]          |
| Origins                 | Returns           | [LinkedIn]           |
| B2B                     | FAQ               | [WhatsApp]           |
| About                   | Contact           |                       |
| Journal                 |                   | Newsletter            |
|                         |                   | [Email____][Subscribe]|
|---------------------------------------------------------------------|
| © 2026 Mafioso Coffee     Privacy Policy   Terms & Conditions       |
======================================================================
```

### Landing Page State & Content Annotations

- **Announcement Bar:** CTA bersifat opsional dan hanya tampil ketika `announcement_link` serta label CTA valid; tombol close menutup bar tanpa mengganggu navbar. Jika announcement dinonaktifkan dari CMS, seluruh bar tidak dirender.
- **Hero origin metadata:** tampilkan origin, region/farm/lot, dan altitude hanya jika tersedia serta dapat dibuktikan dari data origin/produk; field yang tidak tersedia disembunyikan, bukan difabrikasi.
- **Featured Green Beans — populated state:** tampilkan produk terpilih dari backend/CMS berikut origin, process, altitude, grade, tasting notes, price, stock status, dan CTA.
- **Featured Green Beans — empty state:** jika tidak ada featured product yang valid atau tersedia, tampilkan state berikut tanpa membuat produk atau data stok fiktif:

```text
FEATURED GREEN BEANS
[ Coffee Lot Illustration ]
New curated lots are coming soon.
Explore currently available Indonesian green coffee.
[ Browse All Green Beans ]
```

- **Featured Green Beans — loading/error:** gunakan skeleton yang mempertahankan dimensi kartu; bila API gagal, tampilkan pesan ringkas dan tombol **Try Again** sesuai §48.

---

## 2. Product Listing Page (Katalog Biji Kopi)
Fokus pada discoverability dan filter URL-state untuk SEO.

```text
======================================================================
[LOGO: MAFIOSO]    Shop   Origins   B2B   About   Journal    [🔍] [👤] [🛒]
======================================================================
 SHOP GREEN BEANS 
----------------------------------------------------------------------
 FILTER                  |  SORT BY: [ Featured ▼ ] (Featured/Newest/Price) |
                         |                                                   |
 [Search Coffee...]      |  [ Image ]                 [ Image ]              |
                         |  ACEH GAYO   [In Stock]    BALI KINTAMANI [Low Stock] |
 > ORIGIN                |  Washed                    Natural                |
   [ ] West Java         |  Notes: Chocolate          Notes: Citrus, Berry   |
   [ ] East Java         |                                                   |
   [ ] Sumatra           |  Rp xxx/kg                 Rp xxx/kg              |
   [ ] Bali              |  [Add to Cart]             [Add to Cart]          |
   [ ] Other Origins     |                                                   |
                         |                                                   |
 > PROCESS               |  [ Image ]                 [ Image ]              |
   [ ] Washed            |  TORAJA SAPAN [Low Stock]  JAVA PREANGER [In Stock]|
   [ ] Natural           |  Wet Hulled                Honey                  |
   [ ] Honey             |  Notes: Spice              Notes: Caramel         |
                         |  Rp xxx/kg                 Rp xxx/kg              |
 > GRADE                 |  [Add to Cart]             [Add to Cart]          |
                         |                                                   |
 > ALTITUDE              |
   [ ] < 1000 MASL       |
   [ ] 1000–1500 MASL    |
   [ ] > 1500 MASL       |
                         |
 > PRICE RANGE           |
                         |
 > AVAILABILITY          |
   [ ] In Stock Only     |
----------------------------------------------------------------------
                            [ 1 ] [ 2 ] [ 3 ] [ Next > ]
======================================================================
```

---

### Product Listing Interaction Annotation
- Semua filter dan sort disimpan dalam URL state, contoh: `/shop?origin=west-java&process=washed&availability=in-stock&sort=newest`.
- Origin filter selalu mengikuti tepat lima kelompok IA: `west-java`, `east-java`, `sumatra`, `bali`, dan `other-origins`. Region seperti Sulawesi, NTT, atau Papua berada di bawah `other-origins`, bukan menjadi top-level origin tambahan.
- Perubahan filter tidak melakukan full page reload; product grid menampilkan loading/skeleton singkat.
- Empty result state menyediakan tombol **Clear Filters** dan **Browse All Coffee**.
- Mobile: filter dibuka melalui bottom sheet/drawer; jumlah active filter ditampilkan sebagai badge.

---

## 3. Product Detail Page
Menampilkan spesifikasi lengkap untuk meyakinkan pembeli B2C dan B2B.

```text
======================================================================
[LOGO: MAFIOSO]    Shop   Origins   B2B   About   Journal    [🔍] [👤] [🛒]
======================================================================
 Home / Shop / Sumatra / Aceh Gayo Washed
----------------------------------------------------------------------
 [ LARGE PRODUCT GALLERY ]     |  ACEH GAYO
 [ < ]  [ IMAGE 1 ]  [ > ]     |  Origin: Sumatra | Region: Aceh | Process: Washed
                               |
 [ Thumb 1 ] [ Thumb 2 ]       |  Rp xxx.xxx / kg
                               |  
                               |  Weight / Pack: [ 1 kg ▼ ]
                               |  Quantity:      [ - ]  1  [ + ]
                               |  Stock: Available
                               |  
                               |  [ ADD TO CART ]
                               |  [ Request Sample ]
                               |  [ Request Wholesale Price ]
----------------------------------------------------------------------
 COFFEE PROFILE                |  TRACEABILITY
                               |
 Producer  : Koperasi X        |  Farm        : Lot A12
 Region    : Aceh Tengah        |  Grade       : Grade 1
 Altitude  : 1,500 MASL        |  Harvest     : May 2026
 Variety   : Timtim, Ateng     |  Processing  : Fully Washed
 Moisture  : 11%               |  QC Score    : 85.5
 Density   : 720 g/L           |
 Screen Size: 16/18            |
 Cup Score : 84                |
 Minimum Order: 5 kg           |
                               |
 TASTING NOTES: Dark Chocolate, Orange Peel, Caramel
 * Field yang belum tersedia untuk suatu produk ditampilkan sebagai "Not available".
----------------------------------------------------------------------
 RELATED PRODUCTS
 [ Card 1 ]  [ Card 2 ]  [ Card 3 ]  [ Card 4 ]
======================================================================
```

---

## 4. B2B / Wholesale Page
Halaman konversi lead generation untuk roaster, kafe, atau distributor.

```text
======================================================================
[LOGO: MAFIOSO]    Shop   Origins   B2B   About   Journal    [🔍] [👤] [🛒]
======================================================================
|                                                                    |
|                     GREEN COFFEE FOR YOUR BUSINESS                 |
|            Reliable Indonesian specialty green coffee supply.      |
|                                                                    |
----------------------------------------------------------------------
 WHO WE SERVE
 [ Roasters ]  [ Cafés ]  [ Hotels ]  [ Distributors ]  [ Importers ]
----------------------------------------------------------------------
 WHY PARTNER WITH US?
 [Curated Coffee] [Traceability] [Consistent Supply] [Wholesale Pricing] [Logistics Support]
----------------------------------------------------------------------
 HOW IT WORKS
 01 Tell us your needs  →  02 We curate the coffee  →
 03 Receive quotation   →  04 Sample / approval     →
 05 Order & fulfillment
----------------------------------------------------------------------
 REQUEST WHOLESALE QUOTATION

 Company Name*      [______________________]
 Contact Name*      [______________________]
 Email*             [______________________]
 Phone              [______________________]
 Country*           [ Dropdown: Indonesia, Singapore, ... ]
 Business Type*     [ Dropdown: Roaster, Cafe, Hotel, Distributor, Importer ]
 Inquiry Type*      [ Wholesale / Sample / Bulk / Partnership / Supplier ]
 Est. Volume/Month  [ Dropdown: 10-50kg, 50-100kg, 100kg+ ]
 Interested Origins [ Checkboxes: West Java, East Java, Sumatra, Bali, Other Origins ]
 Interested Process [ Checkboxes: Washed, Natural, Honey ]
 Message            [________________________________________]
                    [________________________________________]

                    [ SUBMIT INQUIRY ]
======================================================================
```

---

## 5. Cart Drawer (Keranjang Belanja)
Akses cepat keranjang dari samping halaman.

```text
======================================================================
                                         | YOUR CART              [X] |
                                         |----------------------------|
                                         | [Image] ACEH GAYO Washed   |
                                         | 1 kg                       |
                                         | [-] 2 [+]      Rp xxx.xxx  |
                                         |                            |
                                         | [Image] JAVA PREANGER      |
                                         | 500g                       |
                                         | [-] 1 [+]      Rp xxx.xxx  |
                                         |----------------------------|
                                         | Subtotal:      Rp xxx.xxx  |
                                         | Est. Shipping: Rp xxx.xxx  |
                                         | Total Weight:  2.5 kg      |
                                         |                            |
                                         |       [ CHECKOUT ]         |
                                         |     [ View Full Cart ]     |
======================================================================
```

---

## 6. Checkout Page
Proses bertahap yang aman dan jelas — mengikuti 6 tahap PRD §28: Customer Info → Shipping Address → Shipping Method → Payment → Review → **Order Confirmation**. Lima tahap pertama ditampilkan sebagai step interaktif dengan progress-bar (di bawah); tahap ke-6, Order Confirmation, adalah *completion state* non-interaktif yang tampil otomatis setelah "Place Order" berhasil (lihat Success State di §19) — bukan step yang meminta input dari user, sehingga tidak diberi nomor pada progress-bar.

```text
======================================================================
[LOGO: MAFIOSO COFFEE]                     Secure Checkout [🔒]
======================================================================
 1. CUSTOMER INFO > 2. SHIPPING ADDRESS > 3. SHIPPING METHOD > 4. PAYMENT > 5. REVIEW
----------------------------------------------------------------------
 STEP 1 — CUSTOMER INFO                | ORDER SUMMARY
                                       |
 Full Name*   [__________________]     | Aceh Gayo Washed (x2)
 Email*       [__________________]     | Rp xxx.xxx
 Phone*       [__________________]     |
                                       | Java Preanger Honey (x1)
 [ Continue to Shipping Address ]      | Rp xxx.xxx
                                       |
                                       | Subtotal: Rp xxx.xxx
                                       | Shipping: Rp xxx.xxx
                                       | Discount: - Rp 0
                                       |
                                       | TOTAL:    Rp xxx.xxx
======================================================================
```

```text
======================================================================
[LOGO: MAFIOSO COFFEE]                     Secure Checkout [🔒]
======================================================================
 1. CUSTOMER INFO > 2. SHIPPING ADDRESS > 3. SHIPPING METHOD > 4. PAYMENT > 5. REVIEW
----------------------------------------------------------------------
 STEP 2 — SHIPPING ADDRESS             | ORDER SUMMARY
                                       |
 Address*     [__________________]     | Aceh Gayo Washed (x2)
              [__________________]     | Rp xxx.xxx
 City*        [__________________]     |
 Postal Code* [__________________]     | Java Preanger Honey (x1)
                                       | Rp xxx.xxx
 [ Continue to Shipping Method ]       |
                                       | Subtotal: Rp xxx.xxx
                                       | Shipping: Rp xxx.xxx
                                       | Discount: - Rp 0
                                       |
                                       | TOTAL:    Rp xxx.xxx
======================================================================
```

```text
======================================================================
[LOGO: MAFIOSO COFFEE]                     Secure Checkout [🔒]
======================================================================
 1. CUSTOMER INFO > 2. SHIPPING ADDRESS > 3. SHIPPING METHOD > 4. PAYMENT > 5. REVIEW
----------------------------------------------------------------------
 STEP 3 — SHIPPING METHOD              | ORDER SUMMARY
                                       |
 Destination: Bandung, West Java       | Aceh Gayo Washed (x2)
                                       | Rp xxx.xxx
 ( ) JNE REG        2-3 days  Rp 20.000|
 (*) J&T EXPRESS    1-2 days  Rp 35.000| Java Preanger Honey (x1)
 ( ) SiCepat REG    2-4 days  Rp 18.000| Rp xxx.xxx
                                       |
 [ Continue to Payment ]                | Subtotal: Rp xxx.xxx
                                       | Shipping: Rp  35.000
                                       |
                                       | TOTAL:    Rp xxx.xxx
======================================================================
```

---

## 7. Customer Account - Dashboard & Order Tracking
Riwayat pesanan dan pelacakan status.

```text
======================================================================
[LOGO: MAFIOSO]    Shop   Origins   B2B   About   Journal    [🔍] [👤] [🛒]
======================================================================
 MY ACCOUNT
----------------------------------------------------------------------
 [ Dashboard ]       | HELLO, [Customer Name]
 [ Orders ]          |
 [ Wishlist ]        | RECENT ORDERS
 [ Addresses ]       | Order #ORD-20260819          Status: SHIPPED
 [ Profile ]         | Date: 19 Aug 2026            Total: Rp xxx.xxx
 [ Logout ]          | 
                     | ACCOUNT SNAPSHOT
                     | Wishlist: 2 saved coffees [View]
                     | Default Address: Bandung [Manage]
                     | Profile: Complete [Edit]
                     |
                     | TRACKING TIMELINE:
                     | [v] Order Placed
                     | [v] Payment Confirmed
                     | [v] Processing
                     | [v] Packed
                     | [>] Shipped (Resi: JNE-12345678)
                     | [ ] In Transit
                     | [ ] Delivered
                     | 
                     | [ View Invoice ]  [ Track Detailed Status ]
======================================================================
```

---

## 8. Admin Dashboard
Pusat kendali operasional e-commerce.

```text
======================================================================
 MAFIOSO ADMIN       | DASHBOARD OVERVIEW
----------------------------------------------------------------------
 [Dashboard]         | [ REVENUE ]      [ ORDERS ]      [ AVG ORDER VALUE ]
 [Products]          | Rp xx.xxx.xxx    124 Orders      Rp xxx.xxx
 [Inventory]         | +15% this month  +5% this month  +8% this month
 [Orders]            |
 [Customers]         | [ PRODUCTS SOLD ] [ LOW STOCK ] [ B2B LEADS ] [ CONVERSION ]
 [B2B Leads]         | 286 kg            2 Products    12 New Leads   2.8%
 [Promotions]        | +11% this month   Needs action  Needs review   +0.4 pp
 [Content / CMS]     |------------------------------------------------
 [Users]             | RECENT B2B INQUIRIES
 [Settings]          | 1. Kopi Kenangan   | Roaster | Request Quote [View]
                     | 2. Anomali Coffee  | Cafe    | Sample Request[View]
                     | 3. Jaringan Hotel  | Dist.   | Request Quote [View]
                     |
                     | LOW STOCK ALERTS
                     | - Bali Kintamani Natural (Only 15kg left)
                     | - Toraja Sapan Wet Hulled (Only 8kg left)
======================================================================
```

---

## 9. Coffee Journal Page
Area konten edukasi dan optimasi SEO.

```text
======================================================================
[LOGO: MAFIOSO]    Shop   Origins   B2B   About   Journal    [🔍] [👤] [🛒]
======================================================================
 COFFEE JOURNAL
 Stories from the origin, processing insights, and coffee education.
----------------------------------------------------------------------
 [ LARGE FEATURED ARTICLE IMAGE ]
 
 PROCESSING | 12 Min Read | 19 Aug 2026
 Understanding Indonesian Coffee Processing: Washed vs Natural
 [ Read Article ]
----------------------------------------------------------------------
 LATEST ARTICLES

 [ Image ]                  [ Image ]                 [ Image ]
 ORIGINS | 5 Min Read       GUIDE | 8 Min Read        ORIGINS | 6 Min Read
 Inside West Java Origins   5 Things About Green Bean Exploring Bali Kintamani
 [ Read More ]              [ Read More ]             [ Read More ]
======================================================================
```

---

## 10. About & Origins Page
Cerita mengenai petani, sumber kopi, dan jaminan mutu Mafioso Coffee.

```text
======================================================================
[LOGO: MAFIOSO]    Shop   Origins   B2B   About   Journal    [🔍] [👤] [🛒]
======================================================================
 [ HERO BACKGROUND: Cinematic Video of Indonesian Coffee Farms ]
 
 QUALITY WITHOUT COMPROMISE.
 We work directly with exceptional Indonesian origins.
----------------------------------------------------------------------
 OUR ORIGINS
 [ West Java ]  [ East Java ]  [ Sumatra ]  [ Bali ]  [ Other Origins ]
----------------------------------------------------------------------
 [ INTERACTIVE INDONESIA MAP GRAPHIC ]
 (Pin active on Sumatra)

 ACEH GAYO, SUMATRA
 Elevation: 1,500 - 1,700 MASL
 Known for its bold, earthy, and complex flavor profiles. 
 Grown across extraordinary landscapes by dedicated farmers.
 
 [ View Coffees from Sumatra ]
----------------------------------------------------------------------
 QUALITY STANDARDS
 - Curated Lots        - Traceability
 - Quality Control     - Responsible Sourcing
======================================================================
```

---

## 11. Admin - Order Management (Detail Pesanan)
Untuk mengelola status pengiriman pesanan.

```text
======================================================================
 MAFIOSO ADMIN       | ORDER DETAIL: #ORD-20260819
----------------------------------------------------------------------
 [Dashboard]         | Status: [ PROCESSING ▼ ]  | [ Update Status ]
 [Products]          |------------------------------------------------
 [Inventory]         | CUSTOMER INFO           SHIPPING INFO
 [Orders] (Active)   | Name: Akmal Adrian      Courier: JNE REG
 [Customers]         | Email: akmal@email.com  Tracking: [___________]
 [B2B Leads]         | Phone: 081234567890
 [Promotions]        | 
 [Content / CMS]     | ORDER ITEMS
 [Users]             | 1x Aceh Gayo Washed (1kg)       Rp xxx.xxx
 [Settings]          | 1x Java Preanger Honey (500g)   Rp xxx.xxx
                     | -----------------------------------------------
                     | Subtotal: Rp xxx.xxx 
                     | Shipping: Rp xxx.xxx
                     | TOTAL:    Rp xxx.xxx
                     |
                     | [ Print Invoice ]   [ Print Shipping Label ]
======================================================================
```

---

## 12. Contact & FAQ Page
Informasi kontak publik dan pertanyaan umum.

```text
======================================================================
[LOGO: MAFIOSO]    Shop   Origins   B2B   About   Journal    [🔍] [👤] [🛒]
======================================================================
 GET IN TOUCH
 We'd love to hear from you. 
----------------------------------------------------------------------
 CONTACT US                          | FREQUENTLY ASKED QUESTIONS
                                     |
 Name*     [__________________]      | [+] How long does shipping take?
 Email*    [__________________]      | 
 Subject*  [ Dropdown ▼       ]      | [+] Do you offer wholesale pricing?
 Message*  [__________________]      |
           [__________________]      | [+] Can I request a coffee sample?
           [__________________]      |     Yes! We provide samples for 
                                     |     roasteries and cafes. Please
           [ Send Message ]          |     visit our B2B page to request.
                                     | 
 Email: hello@mafiosocoffee.com      | [+] What is your return policy?
 WhatsApp: +62 812-XXXX-XXXX         | 
======================================================================
```

---

## 13. Admin - Product Management
Katalog CRUD untuk backend.

```text
======================================================================
 MAFIOSO ADMIN       | PRODUCT MANAGEMENT
----------------------------------------------------------------------
 [Dashboard]         | [ + Add New Coffee ]     Search: [__________] 🔍
 [Products] (Active) |
 [Inventory]         | IMAGE | PRODUCT NAME | ORIGIN GROUP  | REGION   | STOCK | ACTION
 [Orders]            | ----------------------------------------------------------------
 [Customers]         | [Img] | Aceh Gayo    | Sumatra       | Aceh     | 150kg | [Edit][Del]
 [B2B Leads]         | [Img] | Kintamani    | Bali          | Kintamani| 15kg  | [Edit][Del]
 [Promotions]        | [Img] | Toraja Sapan | Other Origins | Sulawesi | 8kg   | [Edit][Del]
 [Content / CMS]     | [Img] | Java Preanger| West Java     | Preanger | 200kg | [Edit][Del]
 [Users]             | 
 [Settings]          | PAGE: [ 1 ] [ 2 ] [ 3 ] [ Next > ]
======================================================================
```

**Origin taxonomy rule:** `ORIGIN GROUP` harus salah satu dari **West Java / East Java / Sumatra / Bali / Other Origins**. `REGION` menyimpan provenance yang lebih spesifik seperti Aceh, Kintamani, Sulawesi/Toraja, atau Preanger tanpa membuat kategori origin utama baru.

---

## 14. Admin - B2B Lead Management
Manajemen permintaan sampel dan wholesale quote.

```text
======================================================================
 MAFIOSO ADMIN       | B2B LEADS & WHOLESALE INQUIRIES
----------------------------------------------------------------------
 [Dashboard]         | Filter Status: [ All ▼ ]  Type: [ All ▼ ]
 [Products]          |
 [Inventory]         | DATE   | COMPANY     | TYPE     | VOL/MO  | STATUS
 [Orders]            | --------------------------------------------------------
 [Customers]         | 19 Aug | Kopi Jaya   | Roaster  | 100kg+  | [ NEW ▼ ]
 [B2B Leads] (Active)| 18 Aug | Cafe Senja  | Cafe     | 10-50kg | [ QUOTED ▼ ]
 [Promotions]        | 15 Aug | PT Dist Kopi| Dist.    | 500kg+  | [ WON ▼ ]
 [Content / CMS]     | 10 Aug | Home Roaster| Roaster  | < 10kg  | [ REJECTED▼ ]
 [Users]             | 
 [Settings]          | 
                     | [ Export Leads to CSV ]
======================================================================
```


---
## 15. Authentication Flow (Login & Register)
Menangani sesi pengguna, termasuk validasi *error* dari Laravel.

```text
======================================================================
[LOGO: MAFIOSO]                            [ Back to Home ]
======================================================================
 SIGN IN TO YOUR ACCOUNT             | NEW CUSTOMER?
                                     |
 Email Address                       | Create an account to checkout 
 [______________________]            | faster, track your orders, and 
                                     | save multiple shipping addresses.
 Password                            |
 [______________________]            | [ CREATE AN ACCOUNT ]
                                     |
 [ Forgot Password? ]                | 
                                     | B2B PARTNER?
 [ SIGN IN ]                         | [ Apply for Wholesale Account ]
                                     |
 *Validation Error State:*           |
 [!] These credentials do not match  |
     our records.                    |
======================================================================
```

---
## 16. Search Experience (Overlay & No Result)
*Search* interaktif dengan *autocomplete* dan penanganan ketika barang tidak ditemukan.

```text
======================================================================
[LOGO: MAFIOSO]    Shop   Origins   B2B   About   Journal    [🔍] [👤] [🛒]
======================================================================
 [ SEARCH OVERLAY ]
 
 Search for coffee, origins, or articles...
 [ Gayo_____________________________________________________ ] [ X ]
 
 SUGGESTIONS                  |  PRODUCTS
 - Aceh Gayo Washed           |  [Img] Aceh Gayo Washed   - Rp xxx.xxx
 - Sumatra Gayo Natural       |  [Img] Sumatra Gayo Honey - Rp xxx.xxx
                              |
 ARTICLES                     |
 - The Story of Gayo Farmers  |
 
----------------------------------------------------------------------
 [ SEARCH: "Kopi Luwak" ] - NO RESULT STATE

 0 results found for "Kopi Luwak".
 
 We couldn't find anything matching your search. 
 Mafioso Coffee specializes in curated green beans. 
 
 Try searching for: "Washed", "Sumatra", or "Natural".
 [ Browse All Coffee ]
======================================================================
```

---
## 17. Wishlist & Cart Empty State
Menangani ketika pengguna belum memiliki barang yang disimpan atau keranjang kosong.

```text
======================================================================
 MY ACCOUNT > WISHLIST
----------------------------------------------------------------------
 [ Dashboard ]       | YOUR WISHLIST (2 Items)
 [ Orders ]          |
 [ Wishlist ](Active)| [Img] Aceh Gayo Washed      Rp xxx.xxx
 [ Addresses ]       | Stock: Available            [ Add to Cart ] [X]
 [ Profile ]         |
 [ Logout ]          | [Img] Bali Kintamani        Rp xxx.xxx
                     | Stock: Out of Stock         [ Notify Me ]   [X]
----------------------------------------------------------------------
 *EMPTY STATE EXAMPLE (Cart/Wishlist):*
 
 [ Icon: Empty Box ]
 Your wishlist is currently empty.
 Discover our curated selection of Indonesian green coffee.
 [ Explore Green Beans ]
======================================================================
```

---
## 18. Full Cart Page
Halaman keranjang penuh untuk modifikasi kuantitas, perhitungan estimasi ongkos kirim, dan *coupon code*.

```text
======================================================================
[LOGO: MAFIOSO]    Shop   Origins   B2B   About   Journal    [🔍] [👤] [🛒]
======================================================================
 YOUR SHOPPING CART
----------------------------------------------------------------------
 PRODUCT                     | PRICE      | QTY       | TOTAL
----------------------------------------------------------------------
 [Img] Aceh Gayo Washed      | Rp 150.000 | [-] 2 [+] | Rp 300.000
       1 kg                  |            |           | [ Remove ]
                             |            |           |
 [Img] Java Preanger Honey   | Rp 180.000 | [-] 1 [+] | Rp 180.000
       1 kg                  |            |           | [ Remove ]
----------------------------------------------------------------------
 HAVE A PROMO CODE?            SUBTOTAL:              Rp 480.000
 [__________] [ Apply ]        EST. SHIPPING (JNE):   Rp  45.000
                               DISCOUNT:            - Rp       0
                               -----------------------------------
                               TOTAL:                 Rp 525.000

 [ < Continue Shopping ]                       [ PROCEED TO CHECKOUT ]
======================================================================
```

---
## 19. Checkout Completion (Review, Payment & Success/Failed)
Lanjutan dari *checkout* — Step 4 (Payment) dan Step 5 (Review), diikuti Step 6 **Order Confirmation** sebagai completion state (Success/Failed) sesuai PRD §28.

```text
======================================================================
[LOGO: MAFIOSO COFFEE]                     Secure Checkout [🔒]
======================================================================
 1. CUSTOMER INFO > 2. SHIPPING ADDRESS > 3. SHIPPING METHOD > 4. PAYMENT > 5. REVIEW
----------------------------------------------------------------------
 STEP 4 — PAYMENT METHOD              | ORDER SUMMARY
                                      |
 ( ) Virtual Account (BCA/Mandiri)    | Aceh Gayo (2kg)    Rp 300.000
 ( ) Credit Card / Debit Card         | Java Preanger(1kg) Rp 180.000
 ( ) QRIS                             | Shipping (J&T)     Rp  35.000
 (*) Bank Transfer (Manual)           |
                                      | TOTAL:             Rp 515.000
 [ Continue to Review ]               |
======================================================================
```

```text
======================================================================
[LOGO: MAFIOSO COFFEE]                     Secure Checkout [🔒]
======================================================================
 1. CUSTOMER INFO > 2. SHIPPING ADDRESS > 3. SHIPPING METHOD > 4. PAYMENT > 5. REVIEW
----------------------------------------------------------------------
 STEP 5 — REVIEW YOUR ORDER            | ORDER SUMMARY
                                       |
 Customer   : Akmal Adrian  [Edit]     | Aceh Gayo (2kg)    Rp 300.000
 Address    : Jl. Contoh 123 [Edit]    | Java Preanger(1kg) Rp 180.000
 Shipping   : J&T Express     [Edit]   | Shipping (J&T)     Rp  35.000
 Payment    : Bank Transfer   [Edit]   |
                                       | TOTAL:             Rp 515.000
 [ Place Order ]                       |
----------------------------------------------------------------------
 STEP 6 — ORDER CONFIRMATION (completion state, auto-shown, no user input)

 *SUCCESS STATE:*
 [✓] THANK YOU FOR YOUR ORDER!
 Order Number: #ORD-20260819
 We've sent a confirmation email to akmal@email.com.
 [ View Order Details ]  [ Back to Home ]

 *FAILED STATE:*
 [!] PAYMENT FAILED
 Your transaction could not be processed. Please try another method.
 [ Try Again ]
======================================================================
```

---
## 20. Customer Order Detail
Menampilkan detail lengkap pesanan di dasbor pelanggan.

```text
======================================================================
 MY ACCOUNT > ORDERS > #ORD-20260819
----------------------------------------------------------------------
 [ Dashboard ]       | ORDER #ORD-20260819
 [ Orders ](Active)  | Placed on: 19 Aug 2026 | Status: [ IN TRANSIT ]
 [ Wishlist ]        | 
 [ Addresses ]       | [ Track Package (JNE-12345678) ] [ Download Invoice ]
 [ Profile ]         | 
                     | ITEMS:
                     | 2x Aceh Gayo Washed (1kg)          Rp 300.000
                     | 
                     | SHIPPING ADDRESS:        PAYMENT:
                     | Akmal Adrian             Bank Transfer (BCA)
                     | Jl. Contoh No 123        Status: PAID
                     | Bandung, West Java
======================================================================
```

---
## 21. Admin - B2B Lead Detail
Fasilitas bagi Admin/Sales untuk melakukan *follow-up*, memberikan catatan, dan mengubah status *lead*.

```text
======================================================================
 MAFIOSO ADMIN       | B2B LEAD: Kopi Jaya Roastery
----------------------------------------------------------------------
 [Dashboard]         | Status: [ QUOTED ▼ ]  | [ Convert to Customer ]
 [Products]          |------------------------------------------------
 [Inventory]         | CONTACT INFO            REQUIREMENTS
 [Orders]            | PIC: Budi Santoso       Type: Roaster
 [Customers]         | Email: budi@kopijaya.id Vol/Mo: 100kg+
 [B2B Leads] (Active)| Phone: 081122334455     Interested: Washed, Sumatra
 [Promotions]        | 
 [Content / CMS]     | MESSAGE:
 [Users]             | "We are looking for consistent supply of Gayo..."
 [Settings]          |------------------------------------------------
                     | INTERNAL NOTES (Sales Team):
                     | [ 19 Aug ] Sent quotation for 150kg Gayo. - Admin
                     | 
                     | [ Add Note________________________ ] [ Save Note ]
======================================================================
```

---
## 22. Admin - Inventory Management
Sangat penting untuk bisnis komoditas, di mana stok berbasis berat (kg) dan tercatat riwayatnya (in/out/adjustment).

```text
======================================================================
 MAFIOSO ADMIN       | INVENTORY & STOCK MANAGEMENT
----------------------------------------------------------------------
 [Dashboard]         | [ + Stock Adjustment ]   Filter Origin: [ All ▼ ]
 [Products]          |
 [Inventory] (Active)| PRODUCT NAME       | CURRENT STOCK | MIN. STOCK | STATUS
 [Orders]            | --------------------------------------------------------
 [Customers]         | Aceh Gayo Washed   | 150.0 kg      | 20.0 kg    | [ OK ]
 [B2B Leads]         | Bali Kintamani Nat | 15.0 kg       | 25.0 kg    | [ LOW ]
 [Promotions]        | Java Preanger      | 0.0 kg        | 10.0 kg    | [ OUT ]
 [Content / CMS]     | 
 [Users]             | RECENT TRANSACTIONS (Log):
 [Settings]          | 19 Aug - Aceh Gayo - (-2.0 kg) - Order #123
                     | 18 Aug - Bali Kint - (+50.0kg) - Restock Supplier
                     | 18 Aug - Java Prea - (-1.5 kg) - Sample Sent
======================================================================
```

**Access:** primary module for the **Warehouse** role (PRD §37 roles). Warehouse can create Stock Adjustment and view the transaction log; product pricing/content editing stays restricted to Admin/Super Admin.

---
## 23. Admin - User Management
Pengaturan hak akses sistem (Role) dan membedakan B2B vs B2C.

```text
======================================================================
 MAFIOSO ADMIN       | USER MANAGEMENT
----------------------------------------------------------------------
 [Dashboard]         | [ + Invite User ]        Search: [__________]
 [Products]          |
 [Inventory]         | NAME             | EMAIL            | ROLE       | STATUS
 [Orders]            | --------------------------------------------------------
 [Customers]         | Akmal Adrian     | akmal@email.com  | Super Admin| [Active]
 [B2B Leads]         | Dinda Manager    | dinda@mafioso.com| Admin      | [Active]
 [Promotions]        | John Sales       | john@mafioso.com | Sales      | [Active]
 [Content / CMS]     | Rudi Gudang      | rudi@mafioso.com | Warehouse  | [Active]
 [Users] (Active)    | PT Kopi Jaya     | b2b@kopijaya.com | B2B Cust.  | [Active]
 [Settings]          | Budi Customer    | budi@gmail.com   | Customer   | [Active]
                     |
                     | [Edit User] | [Reset Password] | [Deactivate]

 EDIT USER — ROLE FIELD
 Role*  [ Dropdown: Super Admin / Admin / Sales / Warehouse / B2B Customer / Customer ]
======================================================================
```

---
## 24. Admin - CMS / Journal Editor
Editor artikel untuk mengelola konten dan SEO *metadata*.

```text
======================================================================
 MAFIOSO ADMIN       | CREATE / EDIT ARTICLE
----------------------------------------------------------------------
 [Dashboard]         | Title: [ Understanding Washed Process_______ ]
 [Content / CMS] (>) | Slug:  [ understanding-washed-process_______ ]
 [Users]             | Category: [ Education ▼ ]  Tags: [Process, Gayo]
                     | 
                     | FEATURED IMAGE: [ Upload / Select Media ]
                     | 
                     | CONTENT:
                     | [ B  I  U  Link  Image  H2  H3  Quote ]
                     | [ _________________________________________ ]
                     | [ _________________________________________ ]
                     | 
                     | SEO METADATA:
                     | Meta Title: [_______________________________]
                     | Meta Desc:  [_______________________________]
                     | 
                     | [ Save as Draft ]         [ PUBLISH ARTICLE ]
======================================================================
```

---
## 25. UI States (Out of Stock & 404 Error)
Skenario di mana produk habis atau rute *frontend* tidak ditemukan.

```text
======================================================================
 PRODUCT DETAIL (OUT OF STOCK STATE)
----------------------------------------------------------------------
 [ Image ]           | BALI KINTAMANI NATURAL
                     | 
                     | Rp xxx.xxx / kg
                     |
                     | [!] OUT OF STOCK
                     | We are currently roasting a new batch. 
                     | 
                     | [ Notify Me When Available ]
----------------------------------------------------------------------
 404 NOT FOUND STATE
----------------------------------------------------------------------
                     | [ Icon: Spilled Coffee Cup ]
                     |
                     | 404 - PAGE NOT FOUND
                     | We can't seem to find the page you're looking for.
                     | 
                     | [ Return to Homepage ]   [ Browse Coffees ]
======================================================================
```


---
## 26. Register Page
Formulir pendaftaran pelanggan baru dengan validasi data yang dibutuhkan Laravel.

```text
======================================================================
[LOGO: MAFIOSO]                            [ Back to Sign In ]
======================================================================
 CREATE AN ACCOUNT                   | BENEFITS OF AN ACCOUNT
                                     | 
 Full Name*                          | [✓] Faster Checkout
 [______________________]            | [✓] Track Your Orders
                                     | [✓] Save Multiple Addresses
 Email Address*                      | [✓] Exclusive Offers
 [______________________]            |
                                     | B2B PARTNER?
 Phone Number*                       | [ Apply for Wholesale Account ]
 [______________________]            |
                                     |
 Password*                           |
 [______________________]            |
                                     |
 Confirm Password*                   |
 [______________________]            |
                                     |
 [ ] I agree to the Terms & Conditions and Privacy Policy.
 
 [ CREATE ACCOUNT ]
======================================================================
```

### Email Verification Flow — Registration Completion

PRD §38 mewajibkan email verification sebagai bagian dari autentikasi. Setelah account berhasil dibuat, Laravel mengirim verification email dan frontend menampilkan state berikut.

```text
======================================================================
[LOGO: MAFIOSO]                            [ Back to Home ]
======================================================================
 VERIFY YOUR EMAIL ADDRESS

 We sent a verification link to akmal@email.com.
 Open the email and select "Verify Email" to activate your account.

 [ OPEN EMAIL APP ]             [ RESEND VERIFICATION EMAIL ]
 Didn't receive it? Check your spam folder or resend after 60 seconds.

 Account status: [ EMAIL NOT VERIFIED ]
----------------------------------------------------------------------
 RESEND SUCCESS
 [✓] A new verification email has been sent.
 [ Resend again in 60s ]
----------------------------------------------------------------------
 EXPIRED / INVALID LINK
 [!] This verification link has expired or is no longer valid.
 [ REQUEST NEW VERIFICATION EMAIL ]       [ Back to Sign In ]
----------------------------------------------------------------------
 ALREADY VERIFIED
 [✓] Your email address has already been verified.
 [ CONTINUE TO MY ACCOUNT ]
----------------------------------------------------------------------
 VERIFICATION SUCCESS
 [✓] YOUR EMAIL IS VERIFIED
 Your Mafioso Coffee account is now active.
 [ CONTINUE TO MY ACCOUNT ]               [ EXPLORE GREEN BEANS ]
======================================================================
```

**Verification interaction and security annotations:**
- Pending verification is visible after registration and in the account area until verification succeeds.
- Resend action is rate-limited, prevents duplicate submission, and communicates its cooldown accessibly.
- Verification links are signed, time-limited, and validated server-side; an expired or invalid token never verifies the account.
- Account-sensitive actions and B2B account activation require a verified email; public catalog and origin pages remain accessible.
- Successful verification refreshes authentication/account state and returns the user to the intended account destination.
- When an account email changes, the new address requires verification before being treated as verified.

---
## 27. Forgot & Reset Password Flow
Alur pemulihan akun dari input email hingga pergantian password baru.

```text
======================================================================
 FORGOT PASSWORD?
 Enter your email address and we'll send you a link to reset it.
 
 Email Address
 [______________________]
 
 [ SEND RESET LINK ]       [ < Back to Login ]
----------------------------------------------------------------------
 *EMAIL SENT STATE:*
 [✓] Check your inbox! We've sent a reset link to akmal@email.com.
----------------------------------------------------------------------
 RESET PASSWORD
 
 New Password          [______________________]
 Confirm Password      [______________________]
 
 [ UPDATE PASSWORD ]
======================================================================
```

---
## 28. Customer Profile & Addresses
Manajemen data pribadi dan alamat pengiriman pengguna.

```text
======================================================================
 MY ACCOUNT > PROFILE & ADDRESSES
----------------------------------------------------------------------
 [ Dashboard ]       | PROFILE INFORMATION
 [ Orders ]          | Name:  [ Akmal Adrian       ]
 [ Wishlist ]        | Email: [ akmal@email.com    ]
 [ Addresses ](>)    | Phone: [ 081234567890       ]
 [ Profile ]  (>)    | [ Save Changes ]
 [ Logout ]          | 
                     | CHANGE PASSWORD: [ Update Password ]
                     |------------------------------------------------
                     | SAVED ADDRESSES                     [ + Add New ]
                     | 
                     | [HOME] - (Default)
                     | Akmal Adrian (081234567890)
                     | Jl. Soekarno Hatta No. 123, Bandung, West Java 40266
                     | [ Edit ] [ Delete ]
                     | 
                     | [OFFICE]
                     | Akmal Adrian (081234567890)
                     | Gedung IT, Jl. Cibiru, Bandung 40214
                     | [ Edit ] [ Delete ] [ Set as Default ]
======================================================================
```

---
## 29. Admin - Create/Edit Product
Formulir komprehensif untuk mendata spesifikasi *green bean* secara detail.

```text
======================================================================
 MAFIOSO ADMIN       | CREATE NEW COFFEE
----------------------------------------------------------------------
 [Dashboard]         | GENERAL INFO
 [Products] (Active) | Name*: [________________] SKU: [___________]
 [Inventory]         | Price/kg*: [ Rp _________] Status: [ Active ▼ ]
 [Orders]            | 
 [Customers]         | COFFEE SPECIFICATIONS
 [B2B Leads]         | Origin*:   [ Sumatra ▼ ] Region: [__________]
 [Promotions]        | Farm:      [___________] Producer: [________]
 [Content / CMS]     | Variety:   [___________] Process*: [ Washed ▼ ]
 [Users]             | Altitude:  [___________] Grade:    [________]
 [Settings]          | Harvest:   [___________] Moisture: [____%   ]
                     | Cup Score: [____] Density: [____ g/L]
                     | Screen Size: [____]  Minimum Order: [____ kg]
                     | 
                     | TASTING NOTES (Comma separated)
                     | [ Dark Chocolate, Orange, Caramel___________ ]
                     | 
                     | INVENTORY & MEDIA
                     | Initial Stock (kg)*: [_______] Min Stock: [___]
                     | Images: [ Upload Files ]
                     |
                     | [ Discard ]                  [ SAVE PRODUCT ]
======================================================================
```

---
## 30. Admin - Promotions
Manajemen kupon diskon untuk strategi pemasaran.

```text
======================================================================
 MAFIOSO ADMIN       | PROMOTIONS & COUPONS
----------------------------------------------------------------------
 [Dashboard]         | [ + Create New Promo ]
 [Products]          | 
 [Inventory]         | CODE        | TYPE     | VALUE | EXPIRES | STATUS
 [Orders]            | ---------------------------------------------------
 [Customers]         | ROASTER2026 | Percent  | 15%   | 31 Dec  | [Active]
 [B2B Leads]         | FREESHIP    | Fixed    | 50k   | 30 Sep  | [Active]
 [Promotions](Active)|
                     |---------------------------------------------------
                     | CREATE PROMO DRAWER:
                     | Code: [__________]  Type: [ Percent ▼ ] 
                     | Value: [_______]    Min. Purchase: [ Rp ______ ]
                     | Start: [ DD/MM/YY ] End:  [ DD/MM/YY ]
                     | Usage Limit: [____] [ Save Promo ]
======================================================================
```

---
## 31. Admin - Settings
Konfigurasi global platform.

```text
======================================================================
 MAFIOSO ADMIN       | SYSTEM SETTINGS
----------------------------------------------------------------------
 [Dashboard]         | [ General ]  [ Shipping ]  [ Payment ]  [ Email ]
 [Products]          | 
 [Inventory]         | COMPANY INFORMATION
 [Orders]            | Store Name: [ Mafioso Coffee       ]
 [Customers]         | Contact Email: [ hello@mafioso.com ]
 [B2B Leads]         | WhatsApp:   [ +6281234567890       ]
 [Promotions]        | Address:    [ Jl. Coffee No. 1...  ]
 [Content / CMS]     | 
 [Users]             | SHIPPING SETTINGS
 [Settings] (Active) | Origin City (for API): [ Bandung ▼ ]
                     | Active Couriers: [x] JNE  [x] J&T  [ ] Sicepat
                     | 
                     | PAYMENT GATEWAY (Midtrans/Xendit)
                     | Environment: [ Production ▼ ]
                     | Client Key: [ ******************** ]
                     | 
                     | [ SAVE CONFIGURATION ]
======================================================================
```

---
## 32. Shipping & Detailed Tracking
Pelacakan kronologis pengiriman (integrasi logistik eksternal/internal).

```text
======================================================================
 MY ACCOUNT > ORDERS > TRACKING #JNE-12345678
----------------------------------------------------------------------
 [ Dashboard ]       | SHIPMENT TRACKING
 [ Orders ](Active)  | Order: #ORD-20260819   Courier: JNE REG
                     | Destination: Bandung, West Java
                     |
                     | TRACKING HISTORY
                     | 
                     | [o] 21 Aug 2026 - 10:45
                     |     Delivered to AKMAL ADRIAN.
                     |
                     | [|] 21 Aug 2026 - 08:00
                     |     Out for delivery by courier.
                     |
                     | [|] 20 Aug 2026 - 22:30
                     |     In Transit - Arrived at Bandung Sorting Center.
                     |
                     | [|] 19 Aug 2026 - 18:15
                     |     Shipped - Package handed over to JNE.
                     |
                     | [|] 19 Aug 2026 - 15:00
                     |     Packed - Ready for pickup.
                     |
                     | [|] 19 Aug 2026 - 14:30
                     |     Processing - Order is being prepared.
                     |
                     | [|] 19 Aug 2026 - 14:10
                     |     Payment Confirmed.
                     |
                     | [|] 19 Aug 2026 - 14:05
                     |     Order Placed.
======================================================================
```

---

# PART II — PRD COMPLETION WIREFRAMES & GLOBAL UX SPEC

> Bagian ini melengkapi seluruh requirement PRD yang sebelumnya belum memiliki layar atau annotation eksplisit.

## 33. About Page — Company Profile

```text
======================================================================
[GLOBAL NAVBAR]
======================================================================
[ CINEMATIC COMPANY / ORIGIN VISUAL ]

                         OUR STORY
       Indonesian specialty coffee, curated with purpose.
----------------------------------------------------------------------
WHO WE ARE
Mafioso Coffee is a specialty green coffee company connecting
exceptional Indonesian origins with roasters and businesses.
----------------------------------------------------------------------
OUR SOURCING PHILOSOPHY
[ Direct Relationships ] [ Traceability ] [ Quality First ]
----------------------------------------------------------------------
FARMERS & PRODUCERS
[ Farmer Portrait ]   [ Producer / Cooperative Story ]
[ Read Origin Story ]
----------------------------------------------------------------------
QUALITY CONTROL
Receiving → Sample Prep → Cupping → Physical QC → Lot Approval
----------------------------------------------------------------------
OUR COMMITMENT
[ Responsible Sourcing ] [ Consistent Quality ] [ Transparent Supply ]
----------------------------------------------------------------------
[ Explore Our Origins ]             [ Talk to Our Team ]
----------------------------------------------------------------------
[GLOBAL FOOTER]
======================================================================
```

**Interaction:** editorial scroll reveal; image parallax subtle; reduced-motion fallback.

---

## 34. Origins Listing Page

```text
======================================================================
[GLOBAL NAVBAR]
======================================================================
                         OUR ORIGINS
        Explore specialty coffee across the Indonesian archipelago.
----------------------------------------------------------------------
[ INTERACTIVE INDONESIA MAP — selectable origin pins ]

[West Java] [East Java] [Sumatra] [Bali] [Other Origins]
(tab aktif: Other Origins — mencakup daerah di luar 4 origin utama PRD, mis. Sulawesi, NTT, Papua, sesuai IA PRD §8)
----------------------------------------------------------------------
ORIGIN CARDS
[Image] WEST JAVA       Elevation ...  Known for ... [Explore]
[Image] EAST JAVA       Elevation ...  Known for ... [Explore]
[Image] SUMATRA         Elevation ...  Known for ... [Explore]
[Image] BALI            Elevation ...  Known for ... [Explore]
[Image] SULAWESI (Other Origins)   Elevation ...  Known for ... [Explore]
----------------------------------------------------------------------
FEATURED COFFEES FROM INDONESIA
[Product Card] [Product Card] [Product Card] [Product Card]
----------------------------------------------------------------------
[GLOBAL FOOTER]
======================================================================
```

---

## 35. Origin Detail Page

```text
======================================================================
[GLOBAL NAVBAR]
======================================================================
Home / Origins / Sumatra
----------------------------------------------------------------------
[ LARGE ORIGIN HERO ]
SUMATRA
Aceh Gayo · Mandheling · Kerinci
----------------------------------------------------------------------
ORIGIN PROFILE
Region       : Sumatra, Indonesia
Elevation    : 1,200–1,700 MASL
Climate      : Tropical highland
Common Var.  : Timtim, Ateng, Bourbon
Key Process  : Wet Hulled, Washed, Natural
----------------------------------------------------------------------
[ STORY IMAGE ]                  THE PEOPLE & PLACE
                                 Producer/cooperative/farmer story
                                 and sourcing context.
----------------------------------------------------------------------
TRACEABILITY / SOURCING
Farm/Coop → Processing → QC → Mafioso → Customer
----------------------------------------------------------------------
COFFEES FROM SUMATRA
[Product] [Product] [Product] [Product]
----------------------------------------------------------------------
[ Explore All Green Beans ]
======================================================================
```

**Route pattern:** `/origins/{slug}`.

---

## 36. Coffee Processing Education Page

```text
======================================================================
[GLOBAL NAVBAR]
======================================================================
                    COFFEE PROCESSING
       How processing shapes flavor, structure, and character.
----------------------------------------------------------------------
[ Washed ] [ Honey ] [ Natural ] [ Anaerobic ] [ Wet Hulled ]
----------------------------------------------------------------------
[ PROCESS VISUAL / DIAGRAM ]     WASHED PROCESS
                                 01 Harvest
                                 02 Depulp
                                 03 Fermentation
                                 04 Washing
                                 05 Drying
----------------------------------------------------------------------
FLAVOR TENDENCY
Clean • Bright • Articulate Acidity
Best for: filter / light roast experimentation
----------------------------------------------------------------------
RELATED COFFEES
[Card] [Card] [Card] [Card]
======================================================================
```

**Route pattern:** `/processes/{slug}`; landing tabs may link into this detail.

---

## 37. Product Comparison Page

```text
======================================================================
[GLOBAL NAVBAR]
======================================================================
COMPARE GREEN COFFEE                         [ Clear Comparison ]
----------------------------------------------------------------------
ATTRIBUTE        | ACEH GAYO       | BALI KINTAMANI | JAVA PREANGER
----------------------------------------------------------------------
Image            | [img]           | [img]           | [img]
Origin           | Sumatra         | Bali            | West Java
Process          | Washed          | Natural         | Honey
Altitude         | 1500 MASL       | 1400 MASL       | 1500 MASL
Grade            | Grade 1         | Grade 1         | Grade 1
Cup Score        | 84              | 85              | 84.5
Tasting Notes    | Choc/Citrus     | Berry/Floral    | Caramel/Apple
Moisture         | 11%             | 10.8%           | 11.2%
Density          | 720 g/L         | 710 g/L         | 725 g/L
Screen Size      | 16/18           | 16/18           | 17/18
Price            | Rp ... /kg      | Rp ... /kg      | Rp ... /kg
Availability     | In Stock        | Low Stock       | In Stock
----------------------------------------------------------------------
                  [View/Add]        [View/Add]        [View/Add]
======================================================================
```

**Rule:** maximum 3–4 products; comparison state persists during browsing session.

---

## 38. Journal Article Detail Page

```text
======================================================================
[GLOBAL NAVBAR]
======================================================================
PROCESSING · 12 MIN READ · 19 AUG 2026
UNDERSTANDING INDONESIAN COFFEE PROCESSING:
WASHED VS NATURAL
[ Author / Mafioso Coffee ]                   [ Share ]
----------------------------------------------------------------------
[ LARGE FEATURED IMAGE ]
----------------------------------------------------------------------
ARTICLE BODY
Intro paragraph...

H2 Section Heading
Body copy...
[ Inline Image / Figure ]

H2 Section Heading
Body copy...
----------------------------------------------------------------------
TAGS: [Processing] [Education] [Indonesia]
[ Share: LinkedIn / Copy Link ]
----------------------------------------------------------------------
RELATED ARTICLES
[Article Card] [Article Card] [Article Card]
----------------------------------------------------------------------
NEWSLETTER CTA
[Email________________] [Subscribe]
======================================================================
```

**SEO annotation:** unique slug, meta title, meta description, canonical, Open Graph/social image, structured article data.

---

## 39. B2B Business Account Dashboard

```text
======================================================================
B2B ACCOUNT
----------------------------------------------------------------------
[ Overview ]        | COMPANY: Kopi Jaya Roastery        [Verified]
[ Quotes ]          | Account Manager: John Sales
[ Samples ]         | Wholesale Tier: Partner
[ Bulk Orders ]     |
[ Addresses ]       | ACTIVE QUOTES
[ Company Profile ] | #Q-202608-011  150kg Gayo  [Quoted] [View]
[ Logout ]          |
                    | SAMPLE REQUESTS
                    | Aceh Gayo Washed       [Approved / Sent]
                    |
                    | RECENT BULK ORDERS
                    | #ORD-B2B-0821           [In Transit]
======================================================================
```

**MVP note:** commercial negotiation may still happen manually by email/phone; dashboard records inquiry/quote/sample/order state.

---

## 40. B2B Request Type States — Quote / Sample / Partnership

```text
======================================================================
REQUEST TYPE
( ) Wholesale Quote
( ) Sample Request
( ) Bulk Order
( ) Partnership Inquiry
( ) Supplier Inquiry
----------------------------------------------------------------------
Dynamic fields by request type:

SAMPLE:
Coffee [________▼]  Sample Qty [____g]  Intended Use [________]

QUOTE / BULK:
Coffee/Origin [________▼]  Volume [____kg]  Frequency [One-time/Monthly]
Target Delivery Date [__/__/____]

PARTNERSHIP / SUPPLIER:
Company Role [________▼]  Proposal / Requirement [________________]
----------------------------------------------------------------------
[ Submit Request ]
Success → Request ID + next-step message
Error   → inline validation + retry
======================================================================
```

---

## 41. Admin — Customer Management

```text
======================================================================
MAFIOSO ADMIN       | CUSTOMER MANAGEMENT
----------------------------------------------------------------------
[Global Admin Nav]  | Search [____________]  Type [All▼] Status [All▼]
                    |-----------------------------------------------
                    | NAME       | TYPE | ORDERS | LTV      | STATUS
                    | Akmal      | B2C  | 8      | Rp ...   | Active
                    | Kopi Jaya  | B2B  | 14     | Rp ...   | Active
                    |
                    | [ View Customer ] [ Export CSV ]
======================================================================
```

### Customer Detail

```text
CUSTOMER: AKMAL ADRIAN
Contact | Addresses | Order History | Wishlist | Account Status
----------------------------------------------------------------------
Total Orders: 8   Total Spend: Rp ...   Last Order: 20 Aug 2026
[Deactivate Account] [Reset/Send Password Reset]
```

---

## 42. Admin — Categories Management

```text
======================================================================
MAFIOSO ADMIN       | CATEGORIES
----------------------------------------------------------------------
[Global Admin Nav]  | [ + Add Category ]
                    | NAME          | SLUG          | PRODUCTS | ACTION
                    | Green Beans   | green-beans   | 24       | Edit
                    | Featured      | featured      | 8        | Edit
                    |
                    | Drawer: Name / Slug / Description / SEO fields
======================================================================
```

---

## 43. Admin — Origins Management

```text
======================================================================
MAFIOSO ADMIN       | ORIGINS
----------------------------------------------------------------------
[Global Admin Nav]  | [ + Add Origin ]
                    | ORIGIN      | REGION     | PRODUCTS | STATUS
                    | Sumatra     | Aceh       | 8        | Active
                    | West Java   | Bandung    | 7        | Active
                    |
                    | EDIT ORIGIN:
                    | Name / Slug / Region / Elevation Range
                    | Description / Story / Hero Image / Map Pin
                    | SEO Metadata
======================================================================
```

---

## 44. Admin — Shipping Management

```text
======================================================================
MAFIOSO ADMIN       | SHIPPING
----------------------------------------------------------------------
[Global Admin Nav]  | [ Shipments ] [ Couriers ] [ Tracking ]
----------------------------------------------------------------------
SHIPMENTS
Order          Courier       Resi              Status          Action
#ORD-...       JNE REG       JNE123...          In Transit      [View]
#ORD-...       J&T           JT456...           Packed          [View]
----------------------------------------------------------------------
SHIPMENT DETAIL
Order / Customer / Address / Weight
Courier [JNE▼]  Service [REG▼]  Tracking No [____________]
[ Create/Update Shipment ] [ Print Label ]
----------------------------------------------------------------------
TRACKING SYNC
Last Synced: 21 Aug 2026 20:10     [ Sync Now ]
======================================================================
```

---

## 45. Admin — Homepage / Site Content CMS

```text
======================================================================
MAFIOSO ADMIN       | HOMEPAGE & SITE CONTENT
----------------------------------------------------------------------
[Global Admin Nav]  | [ Announcement ] [ Hero ] [ Featured ] [ Quality ]
                    | [ Origins ] [ B2B CTA ] [ Newsletter ] [ Footer ]
----------------------------------------------------------------------
HERO
Title:       [________________________________]
Subtitle:    [________________________________]
Image/Video: [ Select / Upload Media ]
Origin Metadata [ Linked Origin/Lot ▼ ] Region [________] Altitude [_____ MASL]
Primary CTA Label [________] URL [________]
Secondary CTA Label [_______] URL [________]
[ Preview ]                                    [ Save Changes ]
----------------------------------------------------------------------
ANNOUNCEMENT
[x] Enabled  Text [____________________]
Optional CTA Label [________________] CTA URL [________________]
----------------------------------------------------------------------
FEATURED PRODUCTS
[ Search products... ] Selected: [1][2][3][4] [Reorder]
----------------------------------------------------------------------
SOCIAL / FOOTER
Instagram [________] LinkedIn [________] WhatsApp [________]
======================================================================
```

**Requirement:** content editable without code deployment; preview before publish where practical. Hero origin metadata must reference a real origin/lot, while optional Announcement CTA renders only when both its label and URL are configured.

---

## 46. Admin — Analytics Dashboard

```text
======================================================================
MAFIOSO ADMIN       | ANALYTICS                      [ Last 30 Days ▼ ]
----------------------------------------------------------------------
[ Revenue ] [ Orders ] [ AOV ] [ Products Sold ] [ Conversion ]
----------------------------------------------------------------------
ECOMMERCE FUNNEL
Visitors → Product Views → Add to Cart → Checkout → Purchase
 100%         54%             18%          9%        2.8%
----------------------------------------------------------------------
B2B FUNNEL
B2B Views → Form Start → Submit → Qualified → Quote → Order
----------------------------------------------------------------------
TOP PRODUCTS                        TOP ORIGINS
1. Aceh Gayo ...                    1. Sumatra ...
2. Java Preanger ...                2. West Java ...
----------------------------------------------------------------------
SEARCH & FILTER INSIGHTS
Top Search Terms | Filter Usage | Zero-result Searches
======================================================================
```

---

## 47. Admin — Standard Navigation (applies to all admin screens)

```text
Dashboard
Products
  ├─ Product List
  ├─ Categories
  └─ Origins
Inventory
Orders
Customers
B2B Leads
Promotions
Content / CMS
  ├─ Homepage
  └─ Journal
Shipping
Analytics
Users
Settings
```

**Role visibility / admin access matrix (exactly 6 PRD roles):**

| Role | Admin Area Visibility | Notes |
|---|---|---|
| **Super Admin** | Full admin menu | Full configuration, user/role management, and all CRUD permissions. |
| **Admin** | Full admin menu | Operational full access; sensitive permission changes may remain Super Admin-only at implementation level. |
| **Sales** | Dashboard, Orders, Customers, B2B Leads | Focus on customer follow-up, B2B inquiry, quote, and sales/order visibility. |
| **Warehouse** | Dashboard, Inventory, Orders (view-only) | Primary Inventory role; can create stock adjustments and view stock movement logs. Cannot edit pricing/content. |
| **B2B Customer** | **No admin access** | Uses the dedicated **B2B Business Account Dashboard (§39)** for quotes, samples, bulk orders, addresses, and company profile. |
| **Customer** | **No admin access** | Uses the standard **Customer Account (§7, §20, §28)** only. |

There is **no separate “Content Editor” role in the current PRD**; Content/CMS access is handled by Super Admin/Admin unless the PRD is expanded later. Unauthorized destinations are not merely hidden visually; Laravel backend authorization must reject unauthorized requests even when a route is manually entered.

---

## 48. Global Loading / Error / Empty / Success States

```text
LOADING — PRODUCT GRID
[████████] [████████] [████████]
[████    ] [████    ] [████    ]
Skeleton maintains final card dimensions to avoid layout shift.

LOADING — PRODUCT DETAIL
[ Large image skeleton ] | [Title skeleton]
                         | [Price skeleton]
                         | [CTA skeleton]

API ERROR
[!] We couldn't load this content.
[ Try Again ]

EMPTY FILTER RESULT
No coffee matches these filters.
[ Clear Filters ] [ Browse All Coffee ]

FORM SUBMITTING
[ Spinner ] Sending...   (submit disabled against duplicate submit)

FORM SUCCESS
[✓] Request received. Reference: #REQ-20260821-001

FORM VALIDATION ERROR
Field label
[ invalid value             ]
! Specific correction message

OFFLINE / NETWORK RETRY
Connection interrupted. Check your connection and try again.
[ Retry ]
```

**Applies to:** search, catalog, product detail, cart, checkout, account, B2B forms, newsletter, contact, admin CRUD, CMS.

---

## 49. Responsive Wireframe Rules

### Large Desktop > 1440 px
- Full navigation and generous editorial whitespace; product grids may show 4 columns.
- Content uses a readable max-width while hero/origin visuals can remain cinematic and edge-to-edge.
- Admin uses a persistent left sidebar and may show denser dashboard metrics without reducing legibility.

### Desktop 1024–1440 px
- Full navigation; filter sidebar visible; 3–4 column product grid.
- Product detail uses two-column gallery/information layout.
- Admin uses persistent left sidebar.

### Tablet 640–1023 px
- Navigation condenses as needed; 2-column grids.
- Product detail may remain two-column if readable, otherwise stacks.
- Admin sidebar collapsible.

### Mobile < 640 px

```text
[LOGO]                         [Search] [Cart]
[ Menu ]
------------------------------------------
HERO / CONTENT stacks vertically
------------------------------------------
SHOP
[ Filter (3) ] [ Sort ▼ ]
[ Product Card ]
[ Product Card ]
------------------------------------------
PRODUCT DETAIL
[Swipe Gallery]
Product Info
Weight
Quantity
[ Sticky Add to Cart ]
------------------------------------------
CHECKOUT
[1][2][3][4][5] compact progress
Form
Order Summary [collapsible]
------------------------------------------
ACCOUNT / ADMIN
Sidebar → drawer / sheet navigation
```

**Breakpoint contract:** PRD §51 menggunakan boundary `640px`, `1024px`, dan `1440px`. Untuk menghindari overlap, `1024px` masuk kategori Desktop; Large Desktop berlaku untuk viewport `>1440px`.

**Mobile priorities:** Hero, Product Discovery, CTA, B2B, Origin, Journal, dan Footer tetap tersedia; tap target ≥ 44×44 px, no hover-only critical action, horizontal content scroll avoided except intentional carousel/table comparison, sticky CTA may be used without covering content.

---

## 50. Motion & Interaction Specification

| Component | Default Motion | Duration | Reduced Motion |
|---|---|---:|---|
| Page transition | fade / subtle translate | 300–500ms | instant/fade only |
| Navbar state | background blur/opacity | 300–500ms | instant |
| Hero media | fade + scale 1.05→1 | 600–1000ms | static |
| Hero headline | clip reveal | 500–800ms | fade/static |
| Scroll section | fade-up 30px, ease-out | 500–800ms | opacity only/no translate |
| Editorial image reveal | clip-path / mask expansion | 500–800ms | static/fade only |
| Origin map markers | progressive marker reveal | 80ms stagger | simultaneous/static |
| Traceability timeline | line draws with scroll progress | scroll-linked | complete/static line |
| Product cards | stagger 80ms | per card | simultaneous/static |
| Product hover | image scale ~1.03 + arrow | 150–250ms | no scale required |
| Buttons | arrow translateX(4px); active scale 0.98 | 200–300ms | state only |
| Process tabs | content crossfade | 200–350ms | instant |
| Carousel | swipe / drag / arrow / keyboard navigation | 250–400ms | manual/no autoplay |

### PRD Motion Timing Tokens

```text
Fast       150ms
Normal     300ms
Medium     500ms
Slow       800ms
Cinematic 1200ms
```

### Page-Load Animation Sequence — PRD §43

```text
0ms    → Page background is ready.
150ms  → Logo / navbar fades in.
300ms  → Hero image fades in and scales from 1.05 to 1.00.
450ms  → Hero headline uses clip reveal.
600ms  → Supporting description fades up.
750ms  → Primary and secondary CTA fade up and remain immediately usable.
```

**Reduced-motion fallback:** disable parallax, looping animation, scroll-linked timeline drawing, mask-heavy transitions, and stagger-dependent reveals; preserve readable content through instant rendering or simple opacity transitions.

**Rules:** animation must support comprehension and hierarchy, never block CTA, never delay input, and honor `prefers-reduced-motion`.

---

## 51. Global Navigation Behavior

```text
DESKTOP HERO STATE
Transparent Navbar
      ↓ scroll
Blur / translucent
      ↓
Solid or semi-transparent sticky state

MOBILE
[Menu] → full-screen navigation drawer
Shop
Origins
B2B
About
Journal
Contact
Account
```

- Active nav state visible.
- Cart count updates immediately after cart mutation.
- Keyboard focus state visible.
- Search opens overlay and traps focus correctly until closed.

---

## 52. Accessibility Annotations

- Semantic heading hierarchy (`h1` once per page where appropriate).
- All functional images have meaningful alt text; decorative images use empty alt.
- Form fields have persistent labels, inline errors, and programmatic associations.
- Color is never the only indicator for stock/status/error.
- Keyboard navigation supports navbar, search overlay, dialogs, tabs, cart drawer, checkout, account, and admin actions.
- Focus-visible styling must be obvious against premium dark/light surfaces.
- Modal/drawer focus is trapped and returned to trigger on close.
- Motion respects `prefers-reduced-motion`.
- Text/background combinations meet basic WCAG contrast requirements.

---

## 53. SEO / Metadata Wireframe Annotations

### Public indexable pages
`/`, `/shop`, `/products/{slug}`, `/origins`, `/origins/{slug}`, `/processes/{slug}`, `/journal`, `/journal/{slug}`, `/about`, `/b2b`, `/contact`.

Each requires:
- Unique `<title>` and meta description.
- Canonical URL.
- Open Graph metadata.
- Appropriate structured data where applicable (Product / Article / Organization / Breadcrumb).
- Server-rendered meaningful content where practical.
- Filter URL states must avoid uncontrolled duplicate-index issues through canonical/index strategy.

Account, checkout, admin, and other private/transactional pages should not be indexed.

---

## 54. Analytics Event Mapping

| Wireframe interaction | Event |
|---|---|
| Any public page viewed | `page_view` |
| Product detail opened | `product_view` |
| Catalog filter changed | `product_filter` |
| Search submitted / suggestion selected | `search` |
| Add to cart | `add_to_cart` |
| Remove from cart | `remove_from_cart` |
| Checkout started | `begin_checkout` |
| Successful order | `purchase` |
| Newsletter success | `newsletter_signup` |
| B2B page viewed | `b2b_page_view` |
| B2B form interacted with | `b2b_form_start` |
| B2B request success | `b2b_form_submit` |
| Sample request | `sample_request` |
| Quote request | `quote_request` |
| Contact form success | `contact_submit` |

**Privacy:** do not send passwords, card data, full addresses, or sensitive free-text fields to analytics.

---

## 55. Checkout Validation & Security UX Annotation

```text
Before Place Order:
Client validation
      ↓
Backend re-validation
      ↓
Server recalculates item prices / promo / shipping / total
      ↓
Server re-checks stock
      ↓
Payment session created
      ↓
Order persisted only in valid transaction state
```

User-facing outcomes:
- Price changed → show updated amount and request confirmation where necessary.
- Stock insufficient → identify affected item and offer quantity adjustment/removal.
- Promo invalid/expired → preserve checkout data and explain reason.
- Payment timeout/failure → allow retry without duplicate order/payment.

---

## 56. Global Design-System Wireframe Tokens

```text
TYPOGRAPHY
Display / Hero      → editorial high-contrast type
Heading             → consistent hierarchy
Body                → highly readable sans/serif pairing according to brand
Caption / Meta      → compact but accessible

SPACING
Use generous whitespace; avoid marketplace-density visual clutter.

CORE COMPONENTS
Button / Link / Input / Select / Checkbox / Radio / Tabs / Accordion
Card / Badge / Breadcrumb / Pagination / Drawer / Modal / Toast
Skeleton / Empty State / Error State / Status Timeline / Data Table
```

Final colors, typography families, icon style, radius, shadows, and photography direction follow Mafioso Coffee brand identity; wireframe intentionally remains low-fidelity.

---

# PART III — PRD COVERAGE MATRIX

## 57. Requirement-to-Wireframe Traceability

| PRD Requirement | Covered By | Status |
|---|---|---|
| Premium landing / branding | §1 + §50–56 | ✅ |
| Announcement + optional CTA + editable text/label/URL | §1 + §45 | ✅ |
| Sticky responsive navbar + mobile menu | §1 + §51 | ✅ |
| Hero + CTA + real origin metadata + motion | §1, §45, §50–51 | ✅ |
| Brand statement | §1 | ✅ |
| Featured coffee complete card data + explicit empty/loading/error states | §1 + §48 | ✅ |
| Origin story / provenance | §1, §34–35 | ✅ |
| Coffee processing information | §1, §36 | ✅ |
| Traceability | §1, §3, §35 | ✅ |
| Quality promise | §1, §33 | ✅ |
| B2B CTA | §1, §4 | ✅ |
| Journal preview | §1 | ✅ |
| Newsletter + states/privacy | §1, §48 | ✅ |
| Footer + social/newsletter | §1 | ✅ |
| Product catalog | §2 | ✅ |
| Search / autocomplete / no result | §16 | ✅ |
| Filters: Origin/Process/Grade/Altitude/Price/Availability + all 5 origin groups | §2 | ✅ |
| URL-state filtering | §2 annotation | ✅ |
| Sorting | §2 | ✅ |
| Product comparison | §37 | ✅ |
| Product detail full specification | §3 | ✅ |
| Weight + quantity + dynamic purchase UI | §3 | ✅ |
| Sample / wholesale request | §3, §40 | ✅ |
| Cart drawer | §5 | ✅ |
| Full cart + promo | §18 | ✅ |
| Checkout 6-stage (5 interactive step + Order Confirmation) | §6 + §19 | ✅ |
| Origin IA: West Java/East Java/Sumatra/Bali/Other Origins; region separated from origin group | §2, §4, §10, §13, §34 | ✅ |
| Front/backend price & stock validation UX | §55 | ✅ |
| Payment success/failure | §19 | ✅ |
| Customer account | §7, §20, §28 | ✅ |
| Wishlist | §17 | ✅ |
| Saved addresses | §28 | ✅ |
| Order history/detail/invoice | §7, §20 | ✅ |
| Shipping / detailed tracking | §7, §20, §32 | ✅ |
| Complete status timeline incl. separate Order Placed, Payment Confirmed, Processing, Packed, Shipped, In Transit, Delivered | §7, §32 | ✅ |
| B2B wholesale page | §4 | ✅ |
| Who We Serve + Benefits + Process | §4 | ✅ |
| Wholesale / sample / bulk / partnership / supplier inquiry | §40 | ✅ |
| B2B business account | §39 | ✅ |
| Quote / lead management | §14, §21, §39–40 | ✅ |
| About company profile | §33 | ✅ |
| Origins listing/detail | §34–35 | ✅ |
| Journal listing | §9 | ✅ |
| Journal article detail + SEO/social | §38, §53 | ✅ |
| Contact + FAQ | §12 | ✅ |
| Authentication login/register/reset | §15, §26–27 | ✅ |
| Email verification: pending/resend/expired/invalid/already verified/success | §26 | ✅ |
| Admin dashboard | §8, §46 | ✅ |
| Dashboard metrics incl. Revenue, Orders, AOV, Products Sold, Low Stock, B2B Leads, Conversion Rate | §8, §46 | ✅ |
| Admin product CRUD | §13, §29 | ✅ |
| Admin categories | §42 | ✅ |
| Admin origins | §43 | ✅ |
| Admin inventory | §22 | ✅ |
| Admin order management | §11 | ✅ |
| Admin customers | §41 | ✅ |
| Admin B2B leads | §14, §21 | ✅ |
| All 6 roles + explicit admin access matrix (PRD §37) | §22, §23, §39, §47 | ✅ |
| Admin promotions | §30 | ✅ |
| Admin article CMS | §24 | ✅ |
| Admin homepage/site CMS | §45 | ✅ |
| Admin shipping | §44 | ✅ |
| Admin users / roles | §23, §47 | ✅ |
| Admin settings | §31 | ✅ |
| Analytics | §46, §54 | ✅ |
| Loading state | §48 | ✅ |
| Error state | §16, §19, §25, §27, §48 | ✅ |
| Empty state | §17, §48 | ✅ |
| Success state | §1, §19, §27, §40, §48 | ✅ |
| Responsive PRD breakpoints: mobile <640 / tablet 640–1023 / desktop 1024–1440 / large >1440 | §49 | ✅ |
| Motion timing tokens + page transition/button/scroll reveal durations | §50 | ✅ |
| Page-load animation sequence 0/150/300/450/600/750ms | §50 | ✅ |
| Reduced motion | §50, §52 | ✅ |
| Accessibility baseline | §52 | ✅ |
| SEO baseline | §38, §53 | ✅ |
| Analytics event coverage | §54 | ✅ |

---

## 58. Definition of Wireframe Done

Wireframe dinyatakan **PRD-complete** apabila:

- [x] Seluruh public pages pada product scope memiliki wireframe atau explicit layout specification.
- [x] Seluruh e-commerce flow dari discovery sampai tracking memiliki state utama.
- [x] Seluruh B2B request type memiliki entry point dan admin/customer visibility.
- [x] Seluruh admin module PRD memiliki layar atau navigational specification.
- [x] Authentication mencakup register, login, reset password, dan seluruh email-verification states.
- [x] Lima origin group PRD konsisten pada katalog, B2B, Origins pages, dan admin product taxonomy.
- [x] Loading, error, empty, success, out-of-stock, no-result, dan payment-failed states terdokumentasi.
- [x] Mobile, tablet, desktop, dan large-desktop behavior mengikuti boundary responsive PRD.
- [x] Motion timings, page-load sequence, editorial image reveal, dan reduced-motion behavior mengikuti PRD.
- [x] Accessibility annotation tersedia.
- [x] SEO/public indexing annotation tersedia.
- [x] Analytics event mapping tersedia.
- [x] Checkout validation/security UX terdokumentasi.

> **FINAL STATUS: 100% PRD-ALIGNED AT WIREFRAME / UX-SPEC LEVEL.**

### Important Implementation Boundary
Wireframe ini membuktikan coverage UI/UX terhadap PRD. Requirement murni teknis seperti Laravel authorization, PostgreSQL indexing, API versioning, rate limiting, CSRF/CORS policy, server-side validation, transactional integrity, Core Web Vitals, dan deployment **harus diverifikasi pada SRS/SDD/code/QA**, bukan hanya melalui wireframe.
