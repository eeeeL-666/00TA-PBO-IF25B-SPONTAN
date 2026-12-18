/* ==========================================================================
   LongOutdoor — data.js  (data produk dummy)
   Pemilik: Ajijah  |  Commit terkait: J03, J04, J05, J06
   Harga = rental per hari (Rupiah). Gambar = path relatif dari root proyek.
   ========================================================================== */
(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // [J03] Kategori produk
  LO.categories = [
    { id: 'tenda', name: 'Tenda', image: 'assets/images/categories/tenda.svg', desc: 'Dome, A-frame, hingga family tent' },
    { id: 'tas-carrier', name: 'Tas & Carrier', image: 'assets/images/categories/tas-carrier.svg', desc: 'Carrier 60L–80L dan daypack' },
    { id: 'perlengkapan-tidur', name: 'Perlengkapan Tidur', image: 'assets/images/categories/perlengkapan-tidur.svg', desc: 'Sleeping bag, matras, hammock' },
    { id: 'alat-masak', name: 'Alat Masak', image: 'assets/images/categories/alat-masak.svg', desc: 'Kompor, nesting, dan grill' },
    { id: 'penerangan', name: 'Penerangan', image: 'assets/images/categories/penerangan.svg', desc: 'Lentera, headlamp, senter' },
    { id: 'aksesori', name: 'Aksesori', image: 'assets/images/categories/aksesori.svg', desc: 'Trekking pole, poncho, kursi lipat' }
  ];

  function img(slug) {
    return [
      'assets/images/products/' + slug + '-1.svg',
      'assets/images/products/' + slug + '-2.svg',
      'assets/images/products/' + slug + '-3.svg'
    ];
  }

  // [J03] Produk 1–9 (id, nama, kategori, harga, stok, gambar)
  // [J05] Field tambahan: badge, rating, reviews, short, description, specs, featured
  LO.products = [
    {
      id: 'forester-2p', name: 'Tenda Dome Forester 2P', category: 'tenda', price: 45000, stock: 8,
      badge: 'Terlaris', rating: 4.8, reviews: 126, featured: true, images: img('forester-2p'),
      short: 'Tenda dome ringan untuk 2 orang, cocok untuk pendakian akhir pekan.',
      description: 'Forester 2P adalah tenda dome double layer yang ringan dan cepat dipasang. Flysheet anti air dengan rating 3000 mm menjaga bagian dalam tetap kering saat hujan, sementara ventilasi samping mengurangi embun. Kantong penyimpanan kecil ada di sisi dalam untuk senter dan ponsel.',
      specs: { Kapasitas: '2 orang', Berat: '2,3 kg', Bahan: 'Polyester 190T, ripstop', 'Tahan air': '3000 mm', Ukuran: '210 × 130 × 105 cm', 'Waktu pasang': '± 5 menit' }
    },
    {
      id: 'ridge-4p', name: 'Tenda A-Frame Ridge 4P', category: 'tenda', price: 75000, stock: 5,
      badge: 'Favorit Keluarga', rating: 4.7, reviews: 88, featured: true, images: img('ridge-4p'),
      short: 'Tenda kapasitas 4 orang dengan ruang tinggi dan dua pintu.',
      description: 'Ridge 4P menawarkan ruang berdiri yang lega untuk kelompok kecil. Kerangka aluminium kuat menghadapi angin, dilengkapi dua pintu dan vestibule untuk menyimpan carrier serta sepatu.',
      specs: { Kapasitas: '4 orang', Berat: '4,6 kg', Bahan: 'Polyester 210T + PU', 'Tahan air': '3000 mm', Ukuran: '240 × 210 × 150 cm', Rangka: 'Aluminium 9 mm' }
    },
    {
      id: 'basecamp-6p', name: 'Tenda Tunnel Basecamp 6P', category: 'tenda', price: 110000, stock: 3,
      badge: null, rating: 4.6, reviews: 41, featured: false, images: img('basecamp-6p'),
      short: 'Tenda tunnel besar untuk 6 orang, ideal untuk camping ground.',
      description: 'Basecamp 6P dirancang untuk camping keluarga dan komunitas. Ruang tidur terpisah dari area duduk, dengan jendela mesh besar untuk sirkulasi udara. Pemasangan disarankan oleh dua orang.',
      specs: { Kapasitas: '6 orang', Berat: '7,8 kg', Bahan: 'Polyester 190T', 'Tahan air': '2500 mm', Ukuran: '420 × 240 × 190 cm', 'Waktu pasang': '± 12 menit' }
    },
    {
      id: 'trailmaster-60', name: 'Carrier Trailmaster 60L', category: 'tas-carrier', price: 40000, stock: 10,
      badge: 'Terlaris', rating: 4.8, reviews: 154, featured: true, images: img('trailmaster-60'),
      short: 'Carrier 60 liter dengan back system ergonomis dan rain cover.',
      description: 'Trailmaster 60L cocok untuk pendakian 2–4 hari. Back system berventilasi, hip belt empuk, dan rain cover bawaan membuat beban terasa lebih ringan dan barang tetap aman dari hujan.',
      specs: { Kapasitas: '60 liter', Berat: '1,9 kg', Bahan: 'Cordura 600D', 'Panjang punggung': '45–55 cm (adjustable)', Fitur: 'Rain cover, kantong botol, tali trekking pole' }
    },
    {
      id: 'summit-80', name: 'Carrier Summit 80L', category: 'tas-carrier', price: 50000, stock: 6,
      badge: null, rating: 4.7, reviews: 63, featured: false, images: img('summit-80'),
      short: 'Carrier 80 liter untuk ekspedisi panjang dan perlengkapan banyak.',
      description: 'Summit 80L memiliki kompartemen bawah terpisah untuk sleeping bag, saku atas yang dapat dilepas sebagai tas kecil, dan rangka internal untuk menyalurkan beban ke pinggul.',
      specs: { Kapasitas: '80 liter', Berat: '2,4 kg', Bahan: 'Cordura 600D', Rangka: 'Aluminium internal', Fitur: 'Rain cover, saku atas lepas, hydration port' }
    },
    {
      id: 'daypack-25', name: 'Daypack Rimba 25L', category: 'tas-carrier', price: 20000, stock: 12,
      badge: 'Hemat', rating: 4.5, reviews: 72, featured: false, images: img('daypack-25'),
      short: 'Tas harian 25 liter untuk tektok, trekking singkat, dan perjalanan.',
      description: 'Daypack ringan dengan kompartemen utama luas, saku laptop 14 inci, serta strap dada untuk menjaga tas tetap stabil saat berjalan.',
      specs: { Kapasitas: '25 liter', Berat: '0,8 kg', Bahan: 'Nylon 420D', Fitur: 'Saku laptop 14", strap dada, rain cover' }
    },
    {
      id: 'mummy-bag', name: 'Sleeping Bag Mummy Warm', category: 'perlengkapan-tidur', price: 25000, stock: 14,
      badge: 'Terlaris', rating: 4.9, reviews: 203, featured: true, images: img('mummy-bag'),
      short: 'Sleeping bag model mummy hangat hingga suhu 5°C.',
      description: 'Isian hollow fiber yang hangat dan cepat kering. Model mummy dengan penutup kepala menjaga panas tubuh, dilengkapi resleting dua arah dan kantong kompresi.',
      specs: { Model: 'Mummy', 'Suhu nyaman': '10°C', 'Suhu ekstrem': '5°C', Berat: '1,3 kg', Bahan: 'Polyester + hollow fiber', Ukuran: '210 × 80 cm' }
    },
    {
      id: 'sleeping-pad', name: 'Sleeping Pad Ultralight', category: 'perlengkapan-tidur', price: 15000, stock: 15,
      badge: null, rating: 4.6, reviews: 94, featured: false, images: img('sleeping-pad'),
      short: 'Matras gulung ringan dengan lapisan aluminium penahan dingin.',
      description: 'Matras ini melindungi dari dingin dan lembap tanah. Permukaan bergelombang memberi kenyamanan lebih, dan bisa digulung kecil untuk dipasang di luar carrier.',
      specs: { Tipe: 'Foam gulung', Ketebalan: '1,2 cm', Berat: '0,45 kg', Ukuran: '180 × 55 cm', Lapisan: 'Aluminium foil' }
    },
    {
      id: 'hammock-double', name: 'Hammock Double + Strap', category: 'perlengkapan-tidur', price: 25000, stock: 9,
      badge: 'Baru', rating: 4.7, reviews: 37, featured: true, images: img('hammock-double'),
      short: 'Hammock dua orang lengkap tali pengikat dan karabiner.',
      description: 'Hammock parasut berkapasitas hingga 200 kg. Dilengkapi tree strap yang melindungi pohon, dua karabiner aluminium, dan kantong kecil yang mudah dibawa.',
      specs: { Kapasitas: '2 orang / 200 kg', Berat: '0,6 kg', Bahan: 'Nylon parasut', Ukuran: '300 × 200 cm', Aksesori: 'Tree strap + karabiner' }
    },
    // [J04] Produk 10–18 (alat masak, penerangan, aksesori)
    {
      id: 'stove-windproof', name: 'Kompor Windproof Mini', category: 'alat-masak', price: 20000, stock: 11,
      badge: null, rating: 4.7, reviews: 109, featured: true, images: img('stove-windproof'),
      short: 'Kompor portable tahan angin, hemat gas, dan mudah dilipat.',
      description: 'Kompor mini dengan pelindung angin sehingga api lebih stabil di ketinggian. Kaki lipat menopang nesting hingga 2 kg dan ignition otomatis memudahkan penyalaan.',
      specs: { 'Bahan bakar': 'Gas kaleng (butane/propane)', Output: '2800 W', Berat: '0,3 kg', Fitur: 'Piezo ignition, windshield', Catatan: 'Gas tidak termasuk' }
    },
    {
      id: 'nesting-cookset', name: 'Nesting Cookset 4 Pcs', category: 'alat-masak', price: 22000, stock: 10,
      badge: null, rating: 4.6, reviews: 80, featured: false, images: img('nesting-cookset'),
      short: 'Set panci, wajan, dan mangkok dari aluminium anodized.',
      description: 'Satu set panci bertumpuk yang hemat ruang. Gagang lipat tahan panas dan permukaan anodized membuat pembersihan lebih mudah setelah memasak.',
      specs: { Isi: '2 panci, 1 wajan, 1 tutup', Bahan: 'Aluminium anodized', Kapasitas: '1,2 L dan 0,8 L', Berat: '0,65 kg', Fitur: 'Gagang lipat, tas jaring' }
    },
    {
      id: 'bbq-grill', name: 'BBQ Grill Portable', category: 'alat-masak', price: 25000, stock: 6,
      badge: null, rating: 4.4, reviews: 29, featured: false, images: img('bbq-grill'),
      short: 'Panggangan lipat stainless steel untuk camping bersama teman.',
      description: 'Grill lipat dengan kaki stabil dan tas pembawa. Cocok untuk arang maupun briket, ukuran cukup untuk 4–5 porsi sekali bakar.',
      specs: { Bahan: 'Stainless steel', Ukuran: '45 × 30 × 25 cm', Berat: '1,8 kg', 'Bahan bakar': 'Arang / briket', Fitur: 'Kaki lipat, tas pembawa' }
    },
    {
      id: 'lantern-led', name: 'Lentera LED Camping', category: 'penerangan', price: 15000, stock: 18,
      badge: 'Hemat', rating: 4.8, reviews: 141, featured: true, images: img('lantern-led'),
      short: 'Lentera LED isi ulang dengan tiga mode cahaya dan gantungan.',
      description: 'Lentera terang 300 lumen dengan mode warm, white, dan SOS. Baterai isi ulang USB-C bertahan hingga 12 jam dan dapat digantung di tenda.',
      specs: { Cahaya: '300 lumen', Baterai: '3000 mAh USB-C', 'Waktu nyala': 'Hingga 12 jam', Mode: 'Warm / White / SOS', Berat: '0,28 kg', 'Tahan air': 'IPX4' }
    },
    {
      id: 'headlamp-600', name: 'Headlamp 600 Lumen', category: 'penerangan', price: 12000, stock: 20,
      badge: null, rating: 4.7, reviews: 118, featured: false, images: img('headlamp-600'),
      short: 'Headlamp terang dengan sensor gerak dan baterai isi ulang.',
      description: 'Headlamp 600 lumen dengan lima mode dan sensor gelombang tangan. Tali kepala elastis nyaman dipakai berjam-jam saat summit attack malam hari.',
      specs: { Cahaya: '600 lumen', Baterai: '1200 mAh USB', 'Waktu nyala': '6–30 jam', Mode: '5 mode + sensor', Berat: '0,09 kg', 'Tahan air': 'IPX5' }
    },
    {
      id: 'flashlight-rech', name: 'Senter LED Rechargeable', category: 'penerangan', price: 10000, stock: 16,
      badge: null, rating: 4.3, reviews: 46, featured: false, images: img('flashlight-rech'),
      short: 'Senter aluminium kecil dengan zoom fokus dan jangkauan jauh.',
      description: 'Senter tahan banting dengan fitur zoom. Jangkauan hingga 250 meter dan dapat diisi ulang melalui kabel USB.',
      specs: { Cahaya: '800 lumen', Jangkauan: '250 meter', Baterai: '18650 Li-ion', Bahan: 'Aluminium alloy', Berat: '0,2 kg' }
    },
    {
      id: 'trekking-pole', name: 'Trekking Pole (sepasang)', category: 'aksesori', price: 18000, stock: 14,
      badge: 'Terlaris', rating: 4.8, reviews: 167, featured: true, images: img('trekking-pole'),
      short: 'Sepasang trekking pole aluminium, ringan dan bisa dilipat 3 bagian.',
      description: 'Mengurangi beban pada lutut saat turunan dan menjaga keseimbangan di jalur licin. Pegangan karet busa nyaman, panjang dapat diatur 65–135 cm.',
      specs: { Bahan: 'Aluminium 7075', Panjang: '65–135 cm', Berat: '0,5 kg / pasang', Sistem: 'Flick-lock 3 bagian', Fitur: 'Tali tangan, ujung karbida' }
    },
    {
      id: 'poncho-ripstop', name: 'Jas Hujan Poncho Ripstop', category: 'aksesori', price: 10000, stock: 22,
      badge: null, rating: 4.4, reviews: 58, featured: false, images: img('poncho-ripstop'),
      short: 'Poncho tahan air yang menutup tubuh dan carrier sekaligus.',
      description: 'Poncho ripstop yang cukup lebar untuk menutup carrier. Dilengkapi tudung dengan tali serut dan kancing samping.',
      specs: { Bahan: 'Ripstop 210T PU', Ukuran: 'Panjang 140 cm', Berat: '0,35 kg', Fitur: 'Tudung, kancing samping' }
    },
    {
      id: 'chair-ultralight', name: 'Kursi Lipat Ultralight', category: 'aksesori', price: 18000, stock: 9,
      badge: 'Baru', rating: 4.6, reviews: 33, featured: false, images: img('chair-ultralight'),
      short: 'Kursi lipat ringan dengan pegangan gelas, muat di carrier.',
      description: 'Kursi lipat dengan rangka aluminium, kapasitas hingga 110 kg. Setelah dilipat ukurannya seperti botol minum besar dan mudah dibawa.',
      specs: { Bahan: 'Aluminium + Oxford 600D', Beban: 'Maks 110 kg', Berat: '0,95 kg', 'Ukuran lipat': '35 × 12 cm', Fitur: 'Cup holder' }
    }
  ];

  // [J06] Helper data
  LO.getProduct = function (id) {
    for (var i = 0; i < LO.products.length; i++) {
      if (LO.products[i].id === id) return LO.products[i];
    }
    return null;
  };
  LO.getCategory = function (id) {
    for (var i = 0; i < LO.categories.length; i++) {
      if (LO.categories[i].id === id) return LO.categories[i];
    }
    return null;
  };
  LO.categoryName = function (id) {
    var c = LO.getCategory(id);
    return c ? c.name : id;
  };
  LO.productsByCategory = function (catId) {
    return LO.products.filter(function (p) { return p.category === catId; });
  };
  LO.featuredProducts = function () {
    return LO.products.filter(function (p) { return p.featured; });
  };
  LO.relatedProducts = function (id, limit) {
    var p = LO.getProduct(id);
    if (!p) return [];
    var same = LO.products.filter(function (x) { return x.category === p.category && x.id !== id; });
    var others = LO.products.filter(function (x) { return x.category !== p.category; });
    return same.concat(others).slice(0, limit || 4);
  };
})();
