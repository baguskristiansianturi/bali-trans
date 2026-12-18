/* ==========================================================================
           1. DATA STORES (PACKAGES, BLOGS, STATE)
           ========================================================================== */
        const CURRENCY_RATES = {
            IDR:{symbol:'Rp ',rate:1,format:v=>'Rp '+Math.round(v).toLocaleString('id-ID')},
            USD:{symbol:'$',rate:0.000063,format:v=>'$'+(v*0.000063).toFixed(2)},
            MYR:{symbol:'RM ',rate:0.00027,format:v=>'RM '+(v*0.00027).toFixed(2)},
            SGD:{symbol:'S$',rate:0.000081,format:v=>'S$'+(v*0.000081).toFixed(2)},
            AED:{symbol:'د.إ ',rate:0.00023,format:v=>'د.إ '+(v*0.00023).toFixed(2)},
            INR:{symbol:'₹',rate:0.00525,format:v=>'₹'+(v*0.00525).toFixed(0)},
            AUD:{symbol:'A$',rate:0.000096,format:v=>'A$'+(v*0.000096).toFixed(2)},
            EUR:{symbol:'€',rate:0.000058,format:v=>'€'+(v*0.000058).toFixed(2)}
        };
        const LOCALE_SETTINGS={id:{currency:'IDR',flag:'🇮🇩',code:'ID',lang:'id',dir:'ltr',name:'Bahasa Indonesia'},en:{currency:'USD',flag:'🇬🇧',code:'EN',lang:'en',dir:'ltr',name:'English'}};
        let currentCurrency='IDR',currentLanguage='id';
        try{currentLanguage=localStorage.getItem('baliTransLanguage')||'id';}catch(e){}
        if(!LOCALE_SETTINGS[currentLanguage])currentLanguage='id';
        currentCurrency=LOCALE_SETTINGS[currentLanguage].currency;

        const BALI_PACKAGES = [
            {
                id: 'lovina-dolphin-tour',
                title: 'Bali Dolphin Tour',
                category: 'tour',
                categoryName: 'Paket Tour',
                location: 'Lovina, Wanagiri & Bedugul, North Bali',
                rating: null,
                reviewCount: 0,
                originalPriceIDR: 0,
                priceIDR: 462500,
                badge: 'Paket Privat',
                instantConfirmation: false,
                freeCancellation: false,
                hotelTransfer: false,
                heroImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lovina-dauphins.jpg?width=1200',
                gallery: [
                    'https://commons.wikimedia.org/wiki/Special:FilePath/Lovina-dauphins.jpg?width=1200',
                    'https://commons.wikimedia.org/wiki/Special:FilePath/Dolphins_and_Sunrise_in_Lovina,_Indonesia_Bali_-_panoramio_%283%29.jpg?width=1000',
                    'https://commons.wikimedia.org/wiki/Special:FilePath/Lovina_Beach_Bali.jpg?width=1000',
                    'https://commons.wikimedia.org/wiki/Special:FilePath/Beach_at_Lovina,_Bali.jpg?width=1000',
                    'https://commons.wikimedia.org/wiki/Special:FilePath/Pantai_Lovina.jpg?width=1000'
                ],
                highlights: [
                    'Berangkat dini hari untuk menyaksikan matahari terbit dan mencari lumba-lumba liar di perairan Lovina.',
                    'Perjalanan privat dari area penjemputan yang disepakati, termasuk aktivitas utama dolphin watching dan kebutuhan pokok dalam itinerary.',
                    'Paket mencakup perjalanan perahu, transportasi pribadi pulang-pergi, tiket masuk untuk destinasi yang termasuk dalam itinerary, dan makan siang.',
                    'Lumba-lumba adalah satwa liar; kemunculannya tidak dapat dijamin. Urutan dan waktu kunjungan bisa berubah karena cuaca, kondisi laut, dan lalu lintas.'
                ],
                itinerary: [
                    { time: '03.30', title: 'Penjemputan hotel', desc: 'Perkiraan waktu mulai dari area Bali Selatan/Ubud. Jam akhir dikonfirmasi berdasarkan lokasi jemput.' },
                    { time: '05.50', title: 'Tiba di Lovina', desc: 'Bersiap di tepi pantai dan mengikuti arahan kapten perahu.' },
                    { time: '06.00', title: 'Dolphin watching saat sunrise', desc: 'Naik perahu tradisional untuk mencari lumba-lumba di habitat alaminya. Durasi dan kondisi laut dapat bervariasi.' },
                    { time: '09.00', title: 'Waktu santai dan makan siang', desc: 'Setelah aktivitas dolphin watching, nikmati waktu istirahat dan makan siang sesuai pengaturan perjalanan.' },
                    { time: 'Siang–sore', title: 'Perjalanan kembali', desc: 'Kembali menuju area pengantaran. Lama perjalanan bergantung pada lokasi penjemputan, kondisi lalu lintas, dan pilihan persinggahan tambahan.' },
                    { time: 'Opsional, akhir perjalanan', title: 'Persinggahan Tanah Lot', desc: 'Tambahkan kunjungan ke Tanah Lot sebelum kembali ke lokasi pengantaran. Persinggahan ini tidak termasuk dalam paket dasar.' }
                ],
                options: [
                    { id: 'lovina-standard', name: 'Paket Tour Lovina', priceIDR: 462500, priceMode: 'person', maxGuests: 7, desc: 'Harga per orang untuk perjalanan Lovina dengan transportasi privat dan dolphin watching. Tambahan aktivitas dan upgrade kendaraan dapat dipilih saat checkout.', includes: ['Transportasi pribadi pulang-pergi', 'Driver, bahan bakar dan parkir', 'Perjalanan perahu dolphin watching', 'Tiket masuk destinasi yang termasuk dalam itinerary', 'Makan siang sesuai kesepakatan'], excludes: ['Kunjungan destinasi opsional yang tidak dipilih', 'Snorkeling atau swim with dolphin jika tidak dipilih', 'Pengeluaran pribadi'] }
                ],
                pricingNote: 'Area penjemputan, ketersediaan, menu makan, dan rincian perjalanan dikonfirmasi sebelum pembayaran.'
            }
        ];


        // Isolated design-test fixture. Not added to the public package catalogue.
        const BALI_DOLPHIN_TOUR_PREVIEW = {
            id: 'dolphin-tour-preview',
            title: 'Bali Dolphin Tour',
            location: 'Lovina, North Bali',
            shortDescription: 'Watch dolphins at sunrise in Lovina, with private transport and optional experiences to tailor your day in Bali.',
            heroImage: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=1200&q=85',
            gallery: [
                'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=1200&q=85',
                'https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=900&q=80',
                'https://images.unsplash.com/photo-1518467166778-b88f373ffec7?auto=format&fit=crop&w=900&q=80'
            ]
        };

        // Public editorial catalogue: canonical standalone LDP URLs only.
        const BALI_BLOGS = [
            {
                id: 'pantai-kuta-bali',
                title: 'Pantai Kuta Bali: Surfing, Sunset, dan Serunya Liburan di Tepi Laut',
                category: 'Destinasi',
                date: 'Destinasi · Kuta · Pantai',
                image: 'https://upload.wikimedia.org/wikipedia/commons/0/00/Sunset_in_Kuta.jpg',
                imageAlt: 'Matahari terbenam di Pantai Kuta, Kabupaten Badung, Bali',
                url: '/bali-trans/blog/pantai-kuta-bali/',
                relatedDestinationId: 'kuta-beach',
                snippet: 'Mengenal daya tarik Pantai Kuta, kenangan yang membawa orang ke Bali, serta kehidupan dan pekerjaan yang tumbuh di sekitar pantai ikonik ini.',
                publicationStatus: 'PUBLISHED',
                keywords: 'pantai kuta pantaikuta kuta beach sunset surfing bali wisata destinasi',
                sources: [
                    'https://www.indonesia.travel/id/id/destination/bali-nusa-tenggara/bali/pantai-kuta',
                    'https://sita.badungkab.go.id/destinasi/pantai-kuta-pantai-berpasir-putih-dengan-matahari-terbenam-yang-memukau'
                ]
            }
        ];
