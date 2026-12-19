        const BALI_HELP_TOPICS = {
          faq: { title: 'Frequently asked questions', intro: 'Quick answers about planning a trip, checking service details and contacting our team.', sections: [
            ['How do I ask about a trip?', 'Open Contact, choose the service you need, and share your planned date, pickup area, group size and destinations.'],
            ['Is my booking confirmed when I send an enquiry?', 'No. An enquiry is not a confirmed booking. Wait for written confirmation of the agreed service, price, schedule and payment instructions.'],
            ['What should I check before paying?', 'Check the total price, what is included, pickup details, timing, payment method and cancellation terms for your specific service.'],
            ['Can plans change after confirmation?', 'Contact the team as soon as possible. Changes depend on timing, availability and the terms agreed for your booking.']
          ]},
          'booking-payments': { title: 'Booking and payments', intro: 'Understand the steps from your first enquiry to a confirmed service.', sections: [
            ['1. Share your trip details', 'Tell us the service, date, number of guests, pickup point and places you want to visit.'],
            ['2. Review the proposal', 'Before accepting, check the itinerary or route, service duration, inclusions, exclusions, total price and any additional charges.'],
            ['3. Wait for confirmation', 'Your booking is confirmed only after the agreed details and payment status have been confirmed by the team in writing.'],
            ['4. Pay using the confirmed instructions', 'Use only the payment method and recipient details supplied in your confirmed booking. If anything looks unclear, contact the team before transferring money.'],
            ['Payment records', 'Keep your payment receipt and booking messages so they can be referenced if you need assistance.']
          ]},
          cancellations: { title: 'Changes and cancellations', intro: 'What to do when your plans change.', sections: [
            ['Request changes early', 'Contact the team as soon as you know your date, route, pickup or group size may change. A change is not confirmed until the team agrees to it.'],
            ['Availability and price', 'Changes can affect availability, timing and price. The team will need to confirm any revised details before you rely on them.'],
            ['Cancellation and refunds', 'The cancellation and refund conditions depend on the service and the terms confirmed at booking. Review those terms before payment and contact the team for clarification.'],
            ['Weather or unexpected disruption', 'If conditions may affect a trip, contact the team for guidance. Do not assume a change or refund is automatic unless the confirmed terms say so.']
          ]},
          'manage-booking': { title: 'Manage a booking', intro: 'Find the information you need before asking for a change to an existing booking.', sections: [
            ['Prepare your booking details', 'Include the name used for the booking, service or trip name, travel date and any reference number supplied to you.'],
            ['Tell us what needs to change', 'Explain whether your request concerns the date, pickup location, route, guest count, payment or cancellation. Do not send passwords or full payment-card details.'],
            ['Wait for written confirmation', 'Continue using the original arrangements until the team confirms the requested change.'],
            ['Need help now?', 'Use the Contact page and include only the details needed to identify your booking.']
          ]},
          'airport-transfer': { title: 'Airport transfers', intro: 'Information to prepare when asking about transport to or from Bali’s airport.', sections: [
            ['Details to share', 'Provide your flight number, arrival or departure date and time, number of passengers, luggage count, destination and preferred pickup point.'],
            ['Confirm before travel', 'Ask the team to confirm the pickup location, waiting arrangements, vehicle capacity, price and what happens if your flight is delayed.'],
            ['Availability', 'Submitting an enquiry does not reserve a vehicle. Wait for confirmation of availability and the agreed price.']
          ]},
          'private-transport': { title: 'Private transport', intro: 'Plan a private ride around Bali with the important details agreed in advance.', sections: [
            ['Share the route', 'List your pickup point, destinations, date, approximate start time, number of passengers and luggage.'],
            ['Check what is included', 'Confirm the service duration, route, waiting time, parking or attraction fees, overtime and any other possible charges.'],
            ['Before departure', 'Keep the confirmed itinerary and contact instructions available on the day of travel.']
          ]},
          tours: { title: 'Tours and activities', intro: 'Use these checks when choosing a tour or activity.', sections: [
            ['Review the itinerary', 'Check the places included, expected duration, pickup arrangements, activity requirements and any restrictions.'],
            ['Check inclusions and exclusions', 'Confirm meals, tickets, equipment, guide services and other costs rather than assuming they are included.'],
            ['Prepare for the day', 'Follow the confirmed meeting time and any safety or clothing instructions provided for the activity.']
          ]},
          'island-trip': { title: 'Island trips', intro: 'Plan an island visit by checking transfers, departure points and activity requirements in advance.', sections: [
            ['Confirm the destination and route', 'Share which island you plan to visit, your travel date, group size and any places or activities you want to include.'],
            ['Check transfers and departure times', 'Confirm where and when you need to meet, how transfers are arranged, and whether boat or other transport tickets are included.'],
            ['Prepare for conditions', 'Ask about luggage limits, sea conditions, activity requirements and any documents or equipment you should bring.'],
            ['Confirm the full price', 'Check what is included and which costs, such as meals, entry fees or optional activities, are separate.']
          ]}
        };

        function renderSupportPageHero(title, description, currentLabel) {
          return '<section class="bt-support-hero"><div class="bt-support-container bt-support-hero-inner">' +
            '<nav class="bt-support-breadcrumb" aria-label="Breadcrumb"><a href="./index.html" onclick="event.preventDefault();navigateTo(\'home\')">Home</a><i class="fas fa-chevron-right" aria-hidden="true"></i><span>' + currentLabel + '</span></nav>' +
            '<div class="bt-support-hero-copy"><p class="bt-support-eyebrow">BALI TRANS · CUSTOMER CARE</p><h1>' + title + '</h1><p>' + description + '</p></div>' +
            '</div></section>';
        }

        function renderHelpCenterView() {
          const topics = [
            ['faq','Frequently asked questions','Answers to common planning questions','fa-circle-question'],
            ['booking-payments','Booking and payments','Enquiry steps, confirmation and payment checks','fa-credit-card'],
            ['cancellations','Changes and cancellations','What to do if plans change','fa-calendar-xmark'],
            ['manage-booking','Manage a booking','Prepare details for an existing booking','fa-clipboard-list'],
            ['airport-transfer','Airport transfers','Flight, pickup and luggage details','fa-plane-arrival'],
            ['private-transport','Private transport','Routes, timing and inclusions','fa-car'],
            ['tours','Tours and activities','Itinerary and activity information','fa-map-location-dot'],
            ['island-trip','Island trips','Transfers, departure times and activity preparation','fa-water']
          ];
          return '<main class="bt-support-page bt-support-help">' +
            renderSupportPageHero('How can we help?', 'Find practical guidance for planning your trip, managing a booking and understanding payment or cancellation steps.', 'Help centre') +
            '<section class="bt-support-section"><div class="bt-support-container">' +
              '<div class="bt-support-section-heading"><div><p class="bt-support-eyebrow">HELP & INFORMATION</p><h2>Explore help topics</h2><p>Choose a topic to find the information you need.</p></div></div>' +
              '<div class="bt-help-grid">' + topics.map(function(t){return '<a href="?page=help-topic&item='+t[0]+'" onclick="event.preventDefault();navigateTo(\'help-topic\',\''+t[0]+'\')" class="bt-help-card"><span class="bt-help-icon"><i class="fas '+t[3]+'" aria-hidden="true"></i></span><span class="bt-help-card-copy"><strong>'+t[1]+'</strong><span>'+t[2]+'</span><em>Read guide <i class="fas fa-arrow-right" aria-hidden="true"></i></em></span></a>';}).join('') + '</div>' +
              '<div class="bt-support-note"><span class="bt-support-note-icon"><i class="fas fa-clipboard-check" aria-hidden="true"></i></span><div><h2>Before you confirm a trip</h2><p>Review the agreed price, service details, timing, pickup arrangements and cancellation terms. An enquiry by itself is not a confirmed booking.</p><div class="bt-support-note-actions"><button type="button" class="bt-support-link-button" onclick="navigateTo(\'terms\')">Terms and conditions</button><button type="button" class="bt-support-primary-link" onclick="navigateTo(\'contact\')">Contact our team <i class="fas fa-arrow-right" aria-hidden="true"></i></button></div></div></div>' +
            '</div></section></main>';
        }

                function renderHelpTopicView(slug) {
          const topic = BALI_HELP_TOPICS[String(slug || '')];
          if (!topic) return renderHelpCenterView();
          return `<main class="min-h-screen bg-slate-50"><section class="mx-auto max-w-4xl px-4 py-8 sm:py-12"><nav class="mb-6 text-xs text-slate-500"><button onclick="navigateTo('home')" class="hover:text-teal-700">Home</button><span class="mx-2">/</span><button onclick="navigateTo('help')" class="hover:text-teal-700">Help centre</button><span class="mx-2">/</span><span>${topic.title}</span></nav><p class="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">Help guide</p><h1 class="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">${topic.title}</h1><p class="mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">${topic.intro}</p><div class="mt-8 space-y-4">${topic.sections.map(function(section,index){return '<article class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"><h2 class="font-extrabold text-slate-900">'+section[0]+'</h2><p class="mt-2 text-sm leading-7 text-slate-600">'+section[1]+'</p></article>';}).join('')}</div><div class="mt-8 rounded-2xl bg-teal-50 p-5 sm:p-6"><h2 class="font-extrabold text-slate-900">Still need help?</h2><p class="mt-2 text-sm leading-6 text-slate-600">Send the team your question and relevant trip details. Do not include passwords or full payment-card information.</p><div class="mt-4 flex flex-wrap gap-3"><button onclick="navigateTo('contact')" class="rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white">Contact us</button><button onclick="navigateTo('help')" class="rounded-xl border border-teal-200 bg-white px-4 py-3 text-sm font-bold text-teal-800">All help topics</button></div></div></section></main>`;
        }

        function renderLegalView(kind) {
          const isPrivacy = kind === 'privacy';
          const title = isPrivacy ? 'Privacy policy' : 'Terms and conditions';
          const privacySections = [
            ['Information you provide','When you contact Bali Trans, you may provide your name, contact details, travel date and service request. Please share only information needed to respond to your enquiry.'],
            ['How information is used','Information is used to respond to enquiries, clarify service details and communicate about a possible booking.'],
            ['Sharing and protection','Information may be shared when needed to respond, arrange an agreed service, operate the website or comply with law. Reasonable safeguards should be used, but no internet transmission or storage method is completely secure. Never send passwords or full payment-card details in a message.'],
            ['Browser data','The website may use browser storage or technical data for features such as trip lists and recently viewed items. You can manage browser storage in your browser settings.'],
            ['Your requests and policy updates','You may contact Bali Trans with questions about information you provided or request correction where applicable. This policy may change as the website and services change.'],
            ['Privacy contact','Contact Bali Trans and clearly mark your message as a privacy request.']
          ];
          const termsGroups = [
            { title: 'General terms', intro: 'Applies to enquiries and bookings unless the written confirmation for a specific service states otherwise.', sections: [
              ['Enquiries and confirmation','A WhatsApp message or enquiry is not itself a confirmed booking. Confirmation requires written agreement on service, availability, price, schedule and payment arrangements.'],
              ['Prices and inclusions','Check the written quotation for the service, route or itinerary, vehicle, date, duration, inclusions, exclusions and total price. Ask about unclear items before accepting.'],
              ['Payments','Use only payment instructions confirmed by Bali Trans. Keep relevant messages and receipts. Never share passwords or full payment-card details in a chat.'],
              ['Changes and cancellations','Change, cancellation and refund conditions must be clarified for the specific service before acceptance or payment. A requested change is not approved until confirmed in writing.'],
              ['Guest responsibilities','Provide accurate details, be ready at the agreed pickup point and time, follow safety instructions, and respect local laws, communities and property.'],
              ['Website and third parties','Website information can change and time-sensitive details should be reconfirmed. If independent operators or venues are involved, relevant conditions should be shared before booking.']
            ]},
            { title: 'Car rental and private transport', intro: 'Initial service-specific terms. The written quote must state the actual arrangement and any charges; no unstated fee should be assumed.', sections: [
              ['Rental arrangement','The confirmation must clearly state whether the service includes a driver or is another type of rental. Do not assume self-drive is available unless explicitly confirmed.'],
              ['Vehicle and capacity','Confirm the vehicle category and passenger/luggage capacity before booking. Tell Bali Trans about passenger count, luggage and any child-seat or accessibility needs.'],
              ['Pickup, route and duration','Confirm pickup point, destination or itinerary, date, start time and included duration. Extra stops, waiting, route changes or extensions require agreement and may change the price.'],
              ['Included and extra costs','The quotation should identify included items and any possible extra costs such as parking, tolls, attraction tickets or overtime. Ask for clarification before travel.'],
              ['Delays and day-of changes','Tell Bali Trans promptly if arrival time, pickup, route or group size changes. Revised arrangements depend on availability and are not confirmed until agreed in writing.'],
              ['Cancellation, no-show and refunds','Applicable deadlines, no-show treatment and refund conditions must be communicated and confirmed for the specific booking before acceptance or payment.'],
              ['Safety and conduct','Passengers must follow reasonable safety instructions and applicable law. Any service interruption or refund outcome must follow the confirmed terms and applicable law.']
            ]}
          ];
          const renderSections = sections => sections.map(s => '<section class="rounded-xl border border-slate-100 bg-white p-4"><h3 class="font-extrabold text-slate-900">'+s[0]+'</h3><p class="mt-2 text-sm leading-7 text-slate-600">'+s[1]+'</p></section>').join('');
          const body = isPrivacy
            ? '<div class="space-y-3">'+renderSections(privacySections)+'</div>'
            : '<div class="space-y-4">'+termsGroups.map((g,i) => '<details class="group overflow-hidden rounded-2xl border border-slate-200 bg-white" '+(i===0?'open':'')+'><summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-5 sm:px-6"><span><strong class="block text-base text-slate-900">'+g.title+'</strong><span class="mt-1 block text-sm leading-6 text-slate-500">'+g.intro+'</span></span><i class="fas fa-chevron-down shrink-0 transition group-open:rotate-180" aria-hidden="true"></i></summary><div class="space-y-3 border-t border-slate-100 bg-slate-50/60 p-4 sm:p-5">'+renderSections(g.sections)+'</div></details>').join('')+'<p class="text-xs leading-6 text-slate-500">These are starting conditions and must be reviewed against the actual service before launch. Booking-specific written terms and applicable law take precedence where required.</p>';
          return '<main class="min-h-screen bg-slate-50"><section class="bg-slate-900 text-white"><div class="mx-auto max-w-5xl px-4 py-10 sm:py-14"><p class="text-xs font-extrabold uppercase tracking-[.18em] text-teal-300">Bali Trans · Information</p><h1 class="mt-3 text-3xl font-black tracking-tight sm:text-5xl">'+title+'</h1><p class="mt-4 max-w-3xl text-sm leading-7 text-slate-300">'+(isPrivacy?'How enquiry information is intended to be handled when you contact Bali Trans.':'General conditions, with expandable service groups that can grow as new services are added.')+'</p></div></section><section class="mx-auto max-w-5xl px-4 py-8 sm:py-12"><nav class="mb-6 text-xs text-slate-500"><button onclick="navigateTo(\'home\')" class="hover:text-teal-700">Home</button><span class="mx-2">/</span><button onclick="navigateTo(\'help\')" class="hover:text-teal-700">Help centre</button><span class="mx-2">/</span><span>'+title+'</span></nav><div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-8"><p class="mb-6 text-sm leading-7 text-slate-600">'+(isPrivacy?'This summary must be checked against the actual tools and data-handling practices used by the business.':'Open the section relevant to your service. Additional service-specific terms can be added here without creating a new terms page.')+'</p>'+body+'<p class="mt-8 border-t border-slate-100 pt-5 text-xs leading-6 text-slate-500">For questions about these terms or this policy, contact Bali Trans before accepting a quotation or sharing information.</p><button onclick="navigateTo(\'contact\')" class="mt-4 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white">Contact Bali Trans</button></div></section></main>';
        }

        function renderPartnersView() {
          return `<main class="min-h-screen bg-slate-50"><section class="bg-slate-900 text-white"><div class="mx-auto max-w-5xl px-4 py-12 sm:py-16"><p class="text-xs font-extrabold uppercase tracking-[.18em] text-teal-300">Bali Trans · Working together</p><h1 class="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Local partners</h1><p class="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">Good travel experiences depend on clear communication and respectful cooperation with local service providers.</p></div></section><section class="mx-auto max-w-5xl px-4 py-10 sm:py-14"><div class="grid gap-4 sm:grid-cols-2"><article class="rounded-2xl border border-slate-200 bg-white p-5"><h2 class="font-extrabold text-slate-900">Transport providers</h2><p class="mt-2 text-sm leading-7 text-slate-600">Transport arrangements should be confirmed for each route, date, vehicle capacity and pickup location.</p></article><article class="rounded-2xl border border-slate-200 bg-white p-5"><h2 class="font-extrabold text-slate-900">Tour and activity operators</h2><p class="mt-2 text-sm leading-7 text-slate-600">Activity details, access conditions, inclusions and operator requirements should be reviewed before a trip is confirmed.</p></article><article class="rounded-2xl border border-slate-200 bg-white p-5"><h2 class="font-extrabold text-slate-900">Local communities and venues</h2><p class="mt-2 text-sm leading-7 text-slate-600">Visitors should respect local customs, site rules, private property and the communities that host them.</p></article><article class="rounded-2xl border border-slate-200 bg-white p-5"><h2 class="font-extrabold text-slate-900">Partner enquiries</h2><p class="mt-2 text-sm leading-7 text-slate-600">If you provide a relevant service in Bali and would like to discuss cooperation, share your service area, credentials and contact details.</p><button onclick="navigateTo('contact')" class="mt-4 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white">Make an enquiry</button></article></div></section></main>`;
        }

        function renderServiceInfoView(slug) {
          const key = String(slug || 'airport-transfer');
          const service = BALI_HELP_TOPICS[key] || BALI_HELP_TOPICS['airport-transfer'];
          return `<main class="min-h-screen bg-slate-50"><section class="bg-slate-900 text-white"><div class="mx-auto max-w-5xl px-4 py-12 sm:py-16"><p class="text-xs font-extrabold uppercase tracking-[.18em] text-teal-300">Bali Trans · Service guide</p><h1 class="mt-3 text-3xl font-black tracking-tight sm:text-5xl">${service.title}</h1><p class="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">${service.intro}</p><button onclick="navigateTo('contact')" class="mt-6 rounded-xl bg-teal-500 px-5 py-3 text-sm font-extrabold text-white hover:bg-teal-400">Ask about this service</button></div></section><section class="mx-auto max-w-5xl px-4 py-10 sm:py-14"><div class="space-y-4">${service.sections.map(function(section){return '<article class="rounded-2xl border border-slate-200 bg-white p-5"><h2 class="font-extrabold text-slate-900">'+section[0]+'</h2><p class="mt-2 text-sm leading-7 text-slate-600">'+section[1]+'</p></article>';}).join('')}</div><button onclick="navigateTo('help')" class="mt-7 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700">Browse help centre</button></section></main>`;
        }


        function renderNotFoundView() {
            return '<main class="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center"><p class="text-xs font-extrabold uppercase tracking-widest text-teal-700">Bali Trans</p><h1 class="text-3xl sm:text-4xl font-black text-slate-950 mt-3">We couldn’t find that page</h1><p class="text-sm sm:text-base leading-7 text-slate-600 mt-4">This link may be outdated, or the page has not been added yet.</p><div class="flex flex-col sm:flex-row justify-center gap-3 mt-7"><button type="button" onclick="navigateTo(\'home\')" class="rounded-xl bg-bali-orange px-5 py-3 text-sm font-bold text-white">Back to home</button><button type="button" onclick="navigateTo(\'discovery\',\'region:north\')" class="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700">Explore destinations</button><button type="button" onclick="navigateTo(\'blog\')" class="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700">Read travel guides</button></div></main>';
        }

/* ==========================================================================
           3. VIEW RENDERING FUNCTIONS (bali STYLE)
           ========================================================================== */
        

        /* ABOUT US PAGE */
        function renderAboutView() {
            const baliDetail = 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=82';
            return `
              <main class="bt-about-page">
                <section class="bt-about-hero">
                  <div class="bt-about-hero-shade"></div>
                  <div class="bt-about-wrap bt-about-hero-inner">
                    <nav class="bt-about-breadcrumb" aria-label="Breadcrumb"><button type="button" onclick="navigateTo('home')">Beranda</button><i class="fas fa-chevron-right" aria-hidden="true"></i><span aria-current="page">Tentang Kami</span></nav>
                    <div class="bt-about-hero-copy">
                      <p class="bt-about-kicker">MENGENAL BALI TRANS</p>
                      <h1>Perjalanan di Bali, direncanakan dengan lebih mudah.</h1>
                      <p>Kami membantu Anda mengenal Bali, menemukan pengalaman yang sesuai, dan menyiapkan perjalanan dengan informasi yang lebih jelas sejak awal.</p>
                      <div class="bt-about-hero-actions"><button type="button" class="bt-about-button bt-about-button-light" onclick="navigateTo('packages')">Jelajahi perjalanan <i class="fas fa-arrow-right" aria-hidden="true"></i></button><button type="button" class="bt-about-text-link" onclick="navigateTo('contact')">Hubungi kami</button></div>
                    </div>
                  </div>
                </section>
                <section class="bt-about-section bt-about-intro">
                  <div class="bt-about-wrap bt-about-intro-grid">
                    <div class="bt-about-intro-copy">
                      <p class="bt-about-kicker">SIAPA KAMI</p>
                      <h2>Bali lebih dari sekadar tempat untuk dikunjungi. Ada banyak cerita untuk ditemukan.</h2>
                      <p>Bali Trans hadir untuk membantu wisatawan mengenal berbagai sisi Pulau Bali sekaligus merencanakan perjalanan dengan lebih terarah. Melalui informasi destinasi, inspirasi aktivitas, pilihan perjalanan, dan layanan transportasi privat, kami ingin membuat proses menemukan dan menjelajahi Bali terasa lebih sederhana.</p>
                      <p>Kami percaya rencana perjalanan yang baik dimulai dari informasi yang mudah dipahami: tujuan yang ingin dikunjungi, kebutuhan selama perjalanan, serta rincian layanan yang perlu diketahui sebelum mengambil keputusan.</p>
                    </div>
                    <figure class="bt-about-intro-image"><img src="${baliDetail}" alt="Pemandangan alam dan lanskap perjalanan di Bali" loading="lazy" decoding="async"><figcaption>Temukan sisi Bali yang paling sesuai dengan perjalanan Anda.</figcaption></figure>
                  </div>
                </section>
                <section class="bt-about-section bt-about-offer">
                  <div class="bt-about-wrap">
                    <div class="bt-about-section-heading"><p class="bt-about-kicker">APA YANG KAMI HADIRKAN</p><h2>Satu tempat untuk menemukan inspirasi dan merencanakan perjalanan.</h2><p>Mulai dari mencari tempat menarik hingga memahami pilihan perjalanan, jelajahi informasi dan layanan Bali Trans.</p></div>
                    <div class="bt-about-service-grid">
                      <a class="bt-about-service" href="?page=destinations" onclick="event.preventDefault();navigateTo('destinations')"><span class="bt-about-service-no">01</span><span class="bt-about-service-icon"><i class="fas fa-location-dot" aria-hidden="true"></i></span><h3>Destinasi Bali</h3><p>Kenali pantai, alam, budaya, dan tempat menarik di berbagai wilayah Bali.</p><span class="bt-about-service-link">Jelajahi destinasi <i class="fas fa-arrow-right" aria-hidden="true"></i></span></a>
                      <a class="bt-about-service" href="./bali-adventure-activities.html"><span class="bt-about-service-no">02</span><span class="bt-about-service-icon"><i class="fas fa-compass" aria-hidden="true"></i></span><h3>Aktivitas & Pengalaman</h3><p>Temukan ide aktivitas dan pengalaman untuk mengisi waktu selama di Bali.</p><span class="bt-about-service-link">Lihat aktivitas <i class="fas fa-arrow-right" aria-hidden="true"></i></span></a>
                      <a class="bt-about-service" href="?page=packages" onclick="event.preventDefault();navigateTo('packages')"><span class="bt-about-service-no">03</span><span class="bt-about-service-icon"><i class="fas fa-route" aria-hidden="true"></i></span><h3>Paket Perjalanan</h3><p>Lihat inspirasi perjalanan dan pilihan paket untuk berbagai durasi liburan.</p><span class="bt-about-service-link">Lihat paket perjalanan <i class="fas fa-arrow-right" aria-hidden="true"></i></span></a>
                      <a class="bt-about-service" href="./transport-service.html"><span class="bt-about-service-no">04</span><span class="bt-about-service-icon"><i class="fas fa-car-side" aria-hidden="true"></i></span><h3>Transportasi Privat</h3><p>Pelajari pilihan antar-jemput bandara, pelabuhan, perjalanan antarkota, dan wisata privat.</p><span class="bt-about-service-link">Lihat layanan transportasi <i class="fas fa-arrow-right" aria-hidden="true"></i></span></a>
                    </div>
                  </div>
                </section>
                <section class="bt-about-section bt-about-approach">
                  <div class="bt-about-wrap bt-about-approach-grid">
                    <div class="bt-about-approach-heading"><p class="bt-about-kicker">PENDEKATAN KAMI</p><h2>Merencanakan perjalanan seharusnya terasa jelas, bukan membingungkan.</h2><p>Kami ingin membantu Anda memahami pilihan yang tersedia dan hal-hal yang perlu dipastikan sebelum perjalanan dimulai.</p></div>
                    <div class="bt-about-principles">
                      <article><span>01</span><div><h3>Informasi yang mudah dipahami</h3><p>Kami menyajikan panduan dan rincian perjalanan agar Anda dapat mengenali pilihan serta menyiapkan pertanyaan yang tepat.</p></div></article>
                      <article><span>02</span><div><h3>Perjalanan sesuai kebutuhan</h3><p>Setiap wisatawan memiliki waktu, minat, dan kebutuhan yang berbeda. Rencana perjalanan dapat dibicarakan berdasarkan kebutuhan Anda.</p></div></article>
                      <article><span>03</span><div><h3>Kejelasan sebelum konfirmasi</h3><p>Rute, jadwal, ketersediaan, fasilitas, harga, dan ketentuan perlu dipahami serta disepakati sebelum pemesanan dikonfirmasi.</p></div></article>
                    </div>
                  </div>
                </section>
                <section class="bt-about-muslim">
                  <div class="bt-about-wrap bt-about-muslim-inner">
                    <div><p class="bt-about-kicker">PERJALANAN YANG INKLUSIF</p><h2>Memahami kebutuhan perjalanan yang berbeda.</h2></div>
                    <div><p>Sebagian wisatawan Muslim memiliki kebutuhan praktis seperti mencari pilihan makanan halal, mengatur waktu ibadah, atau mengetahui lokasi masjid di sepanjang perjalanan. Kami memahami pentingnya hal-hal tersebut dan mendorong agar kebutuhan khusus disampaikan saat merencanakan perjalanan.</p><p>Rincian bantuan dan ketersediaannya perlu dibicarakan serta dikonfirmasi sesuai layanan dan rute yang dipilih. Bali Trans terbuka untuk wisatawan dari berbagai negara dan latar belakang.</p></div>
                  </div>
                </section>
                <section class="bt-about-section bt-about-vision">
                  <div class="bt-about-wrap">
                    <div class="bt-about-section-heading"><p class="bt-about-kicker">ARAH DAN NILAI KAMI</p><h2>Hal yang ingin kami wujudkan.</h2></div>
                    <div class="bt-about-vision-grid">
                      <article class="bt-about-vision-card"><span class="bt-about-vision-label">VISI</span><h3>Menjadi mitra perjalanan yang membantu wisatawan mengenal dan menikmati Bali dengan lebih mudah, nyaman, dan penuh makna.</h3></article>
                      <article class="bt-about-vision-card bt-about-mission-card"><span class="bt-about-vision-label">MISI</span><ul><li>Menyediakan informasi perjalanan Bali yang berguna, jelas, dan mudah dijelajahi.</li><li>Menghadirkan pilihan layanan perjalanan yang dapat disesuaikan dengan kebutuhan wisatawan.</li><li>Mengutamakan komunikasi yang terbuka mengenai rincian dan ketentuan layanan.</li><li>Mengembangkan pendekatan pelayanan yang ramah, penuh perhatian, dan inklusif.</li></ul></article>
                    </div>
                  </div>
                </section>
                <section class="bt-about-cta">
                  <div class="bt-about-wrap bt-about-cta-inner"><div><p class="bt-about-kicker">MULAI RENCANAKAN PERJALANAN</p><h2>Sudah punya gambaran perjalanan ke Bali?</h2><p>Ceritakan rencana Anda. Kami siap membantu membahas pilihan perjalanan dan informasi yang perlu dipersiapkan.</p></div><button type="button" class="bt-about-button" onclick="navigateTo('contact')">Hubungi Bali Trans <i class="fas fa-arrow-right" aria-hidden="true"></i></button></div>
                </section>
              </main>
            `;
        }

        function renderImageCreditsView() {
            const credits = [
                {name:'Cliff at Uluwatu Temple, Bali',author:'Emma THERY',license:'CC BY-SA 4.0',file:'https://commons.wikimedia.org/wiki/File:Cliff_at_Uluwatu_temple,_Bali.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
                {name:'Rice Terraces, Ubud, Bali',author:'Vyacheslav Argenberg',license:'CC BY 4.0',file:'https://commons.wikimedia.org/wiki/File:Rice_terraces,_Ubud,_Bali.jpg',licenseUrl:'https://creativecommons.org/licenses/by/4.0/'},
                {name:'Tirta Gangga',author:'Umar Khatab Eko Putrawan',license:'CC BY-SA 4.0',file:'https://commons.wikimedia.org/wiki/File:Tirta_Gangga.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
                {name:'Lovina Beach Bali',author:'Tisa0603',license:'CC0 1.0',file:'https://commons.wikimedia.org/wiki/File:Lovina_Beach_Bali.jpg',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'},
                {name:'West Bali National Park Beach from Bali Strait',author:'F. H. Panggabean',license:'CC BY-SA 4.0',file:'https://commons.wikimedia.org/wiki/File:West_Bali_National_Park_Beach_from_Bali_Strait.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
                {name:'Kelingking Beach',author:'Siapus',license:'CC BY-SA 4.0',file:'https://commons.wikimedia.org/wiki/File:Kelingking_Beach.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
                {name:'Lovina Dolphins',author:'Kahadni',license:'CC BY-SA 4.0',file:'https://commons.wikimedia.org/wiki/File:Lovina-dauphins.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
                {name:'Dolphins and Sunrise in Lovina, Indonesia Bali',author:'Michelle Maria',license:'CC BY 3.0',file:'https://commons.wikimedia.org/wiki/File:Dolphins_and_Sunrise_in_Lovina,_Indonesia_Bali_-_panoramio_(3).jpg',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'},
                {name:'Beach at Lovina, Bali',author:'Ken Eckert',license:'CC BY-SA 4.0',file:'https://commons.wikimedia.org/wiki/File:Beach_at_Lovina,_Bali.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
                {name:'Pantai Lovina',author:'Tisa0603',license:'CC0 1.0',file:'https://commons.wikimedia.org/wiki/File:Pantai_Lovina.jpg',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'},
                {name:'Bali coastal landscape (article illustration)',author:'Unsplash contributor; photo ID photo-1537996194471-e657df975ab4',license:'Unsplash License',file:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',licenseUrl:'https://unsplash.com/license'},
                {name:'Balinese food (article illustration)',author:'Unsplash contributor; photo ID photo-1555400038-63f5ba517a47',license:'Unsplash License',file:'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=800&q=80',licenseUrl:'https://unsplash.com/license'},
                {name:'Pantai Kelingking, Nusa Penida',author:'Kresnanta',license:'CC BY-SA 4.0',file:'https://commons.wikimedia.org/wiki/File:Pantai_Kelingking,_Nusa_Penida.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
                {name:'Crystal Bay Beach',author:'Siapus',license:'CC BY-SA 4.0',file:'https://commons.wikimedia.org/wiki/File:Crystal_Bay_Beach.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
                {name:'Diamond Beach in Nusa Penida, Bali',author:'Stryn',license:'CC BY-SA 4.0',file:'https://commons.wikimedia.org/wiki/File:Diamond_Beach_in_Nusa_Penida,_Bali.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
                {name:'Atuh Beach, Nusa Penida Bali',author:'Hendrojkson',license:'CC BY-SA 4.0',file:'https://commons.wikimedia.org/wiki/File:Atuh_Beach,_Nusa_Penida_Bali.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
            ];
            return `
                <section class="bg-slate-950 text-white"><div class="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
                    <p class="text-xs font-extrabold uppercase tracking-[.18em] text-teal-300">Bali Trans</p>
                    <h1 class="mt-3 text-3xl font-black sm:text-4xl">Photo credits</h1>
                    <p class="mt-4 max-w-3xl text-sm leading-6 text-slate-300">Some destination photographs are sourced from Wikimedia Commons. Credits and license links are listed below. Images are resized for display; the original files and license terms are available from each source page.</p>
                </div></section>
                <section class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
                    <div class="space-y-3">${credits.map((item,index)=>`
                        <article class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                            <div class="flex items-start gap-3"><span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-xs font-extrabold text-teal-800">${String(index+1).padStart(2,'0')}</span>
                            <div class="min-w-0"><h2 class="font-extrabold text-slate-900">${item.name}</h2><p class="mt-1 text-sm text-slate-600">Author: ${item.author} · License: <a class="font-semibold text-teal-700 underline" href="${item.licenseUrl}" target="_blank" rel="noopener noreferrer">${item.license}</a></p><a class="mt-2 inline-flex text-xs font-bold text-slate-500 underline" href="${item.file}" target="_blank" rel="noopener noreferrer">View original source</a></div></div>
                        </article>`).join('')}</div>
                    <button type="button" onclick="navigateTo('home')" class="mt-7 rounded-xl bg-teal-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-teal-700">Back to Bali Trans</button>
                </section>
            `;
        }

        /* CONTACT PAGE */
        function renderContactView() {
          const minDate = (() => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().split('T')[0]; })();
          return `
            <main class="bt-about-page bt-contact-redesign">
              <section class="bt-about-hero bt-contact-hero">
                <div class="bt-about-hero-shade"></div>
                <div class="bt-about-wrap bt-about-hero-inner">
                  <nav class="bt-about-breadcrumb" aria-label="Breadcrumb"><button type="button" onclick="navigateTo('home')">Beranda</button><i class="fas fa-chevron-right" aria-hidden="true"></i><span aria-current="page">Kontak</span></nav>
                  <div class="bt-about-hero-copy">
                    <p class="bt-about-kicker">HUBUNGI BALI TRANS</p>
                    <h1>Kami siap membantu rencana perjalanan Anda.</h1>
                    <p>Butuh bantuan cepat atau ingin menanyakan layanan? Pilih jalur komunikasi yang paling sesuai dengan kebutuhan Anda.</p>
                  </div>
                </div>
              </section>
              <section class="bt-about-section bt-contact-main">
                <div class="bt-about-wrap">
                  <div class="bt-contact-intro-new"><p class="bt-about-kicker">PILIH JALUR KOMUNIKASI</p><h2>Ada yang bisa kami bantu?</h2><p>Untuk bantuan langsung, hubungi layanan pelanggan. Untuk pertanyaan layanan atau permintaan informasi, kirimkan detail melalui formulir.</p></div>
                  <div class="bt-contact-channel-grid">
                    <article class="bt-contact-channel bt-contact-channel-primary"><span class="bt-contact-channel-icon"><i class="fas fa-headset" aria-hidden="true"></i></span><div class="bt-contact-channel-content"><span class="bt-contact-channel-label">BANTUAN LANGSUNG</span><h3>Layanan Pelanggan 24 Jam</h3><p>Tim layanan pelanggan siap membantu pertanyaan dan kendala perjalanan kapan pun Anda membutuhkan bantuan.</p><button type="button" onclick="openContactWhatsApp()">Hubungi layanan pelanggan <i class="fas fa-arrow-right" aria-hidden="true"></i></button></div><span class="bt-contact-live"><i></i> 24 jam</span></article>
                    <article class="bt-contact-channel"><span class="bt-contact-channel-icon"><i class="fas fa-envelope-open-text" aria-hidden="true"></i></span><div class="bt-contact-channel-content"><span class="bt-contact-channel-label">PERTANYAAN LAYANAN</span><h3>Permintaan Informasi</h3><p>Tanyakan pilihan layanan, kebutuhan perjalanan, rincian fasilitas, atau informasi sebelum Anda mengambil keputusan.</p><button type="button" onclick="document.getElementById('contactEnquiryForm').scrollIntoView({behavior:'smooth',block:'start'})">Kirim pertanyaan <i class="fas fa-arrow-down" aria-hidden="true"></i></button></div></article>
                  </div>
                  <div class="bt-contact-form-layout">
                    <div class="bt-contact-form-copy"><p class="bt-about-kicker">FORMULIR PERMINTAAN</p><h2>Ceritakan kebutuhan Anda.</h2><p>Isi beberapa informasi singkat. Tim kami akan meninjau pertanyaan Anda dan membantu menjelaskan langkah selanjutnya.</p><div class="bt-contact-form-note"><i class="fas fa-circle-info" aria-hidden="true"></i><span>Formulir ini untuk pertanyaan dan permintaan informasi, bukan pemesanan atau konfirmasi reservasi.</span></div><div class="bt-contact-privacy"><i class="fas fa-shield-halved" aria-hidden="true"></i><span>Informasi yang Anda berikan digunakan untuk menindaklanjuti permintaan ini.</span></div></div>
                    <section class="bt-contact-form-card-new" aria-labelledby="btContactFormTitle">
                      <h3 id="btContactFormTitle">Kirim permintaan Anda</h3><p class="bt-contact-form-subtitle">Kolom bertanda * wajib diisi.</p>
                      <form id="contactEnquiryForm" onsubmit="submitContactEnquiry(event)" class="bt-support-form bt-contact-form-new">
                        <label class="bt-support-field"><span>Nama lengkap <b>*</b></span><input id="contactName" name="name" required autocomplete="name" placeholder="Nama Anda"></label>
                        <div class="bt-support-form-grid">
                          <label class="bt-support-field"><span>Email <b>*</b></span><input id="contactEmail" name="email" type="email" required autocomplete="email" placeholder="nama@email.com"></label>
                          <label class="bt-support-field"><span>Nomor WhatsApp</span><input id="contactPhone" name="phone" type="tel" autocomplete="tel" placeholder="+62..."></label>
                        </div>
                        <div class="bt-support-form-grid">
                          <label class="bt-support-field"><span>Layanan yang ditanyakan <b>*</b></span><select id="contactService" name="service" required><option value="">Pilih layanan</option><option>Sewa mobil</option><option>Sewa motor</option><option>Antar-jemput bandara</option><option>Antar-jemput pelabuhan</option><option>Transportasi privat</option><option>Paket perjalanan / tur</option><option>Lainnya</option></select></label>
                          <label class="bt-support-field"><span>Rencana tanggal</span><input id="contactDate" name="date" type="date" min="${minDate}"></label>
                        </div>
                        <label class="bt-support-field bt-support-message-field"><span>Pesan atau pertanyaan <b>*</b></span><textarea id="contactMessage" name="message" required rows="4" placeholder="Tuliskan kebutuhan atau hal yang ingin Anda tanyakan..."></textarea></label>
                        <div class="bt-contact-form-submit"><button type="submit">Kirim permintaan <i class="fas fa-arrow-right" aria-hidden="true"></i></button><p>Belum ada pemesanan yang dibuat melalui formulir ini.</p></div>
                      </form>
                    </section>
                  </div>
                  <div class="bt-contact-help-strip"><div><span class="bt-contact-help-strip-icon"><i class="fas fa-book-open" aria-hidden="true"></i></span><div><strong>Masih mencari informasi?</strong><p>Temukan jawaban atas pertanyaan umum seputar perjalanan dan layanan Bali Trans.</p></div></div><button type="button" onclick="navigateTo('help')">Kunjungi Pusat Bantuan <i class="fas fa-arrow-right" aria-hidden="true"></i></button></div>
                </div>
              </section>
            </main>`;
        }

        function openContactWhatsApp() {
          const number = window.BALI_TRANS_WHATSAPP_NUMBER || '';
          if (!number) { showToast('Kontak layanan pelanggan belum tersedia. Silakan gunakan formulir permintaan.'); return; }
          window.open('https://wa.me/' + number.replace(/[^0-9]/g, ''), '_blank', 'noopener');
        }

        function renderAccountView() {
            var mode = String(currentViewParams || new URLSearchParams(window.location.search).get('mode') || 'login').toLowerCase();
            var signedIn = false, user = {};
            try {
                user = JSON.parse(localStorage.getItem('baliTransUser') || '{}');
                signedIn = !!(localStorage.getItem('baliTransSession') && user && (user.name || user.email));
            } catch (e) { user = {}; }
            if (mode === 'dashboard' || signedIn) return renderGuestDashboard(user);
            var register = mode === 'register';
            var title = register ? 'Create your account' : 'Welcome back';
            var intro = register ? 'Save your favourite trips and keep your travel details together.' : 'Sign in to keep your Bali plans organised in one place.';
            return '<main class="bt-account-page"><section class="bt-account-hero"><div class="bt-account-hero-inner"><p class="bt-account-kicker">BALI TRANS · YOUR ACCOUNT</p><h1>' + title + '</h1><p>' + intro + '</p><div class="bt-account-trust"><span><i class="fas fa-heart"></i> Saved favourites</span><span><i class="fas fa-suitcase-rolling"></i> Trip overview</span><span><i class="fas fa-star"></i> Your reviews</span></div></div></section>' +
                '<section class="bt-account-main"><div class="bt-account-auth-card"><div class="bt-account-tabs"><button type="button" class="' + (!register ? 'is-active' : '') + '" onclick="navigateTo(\'account\',\'login\')">Log in</button><button type="button" class="' + (register ? 'is-active' : '') + '" onclick="navigateTo(\'account\',\'register\')">Create account</button></div>' +
                '<div class="bt-account-form-wrap"><h2>' + (register ? 'Join Bali Trans' : 'Log in to Bali Trans') + '</h2><p class="bt-account-form-intro">' + (register ? 'A few details to get started.' : 'Enter your account details to continue.') + '</p>' +
                '<form class="bt-account-form" onsubmit="submitAccountAccess(event,\'' + (register ? 'register' : 'login') + '\')">' +
                (register ? '<label>Full name<input name="name" autocomplete="name" placeholder="Your full name" required></label>' : '') +
                '<label>Email address<input type="email" name="email" autocomplete="email" placeholder="you@example.com" required></label>' +
                (register ? '<label>WhatsApp number <span class="bt-account-optional">Optional</span><input type="tel" name="phone" autocomplete="tel" placeholder="+62..."></label>' : '') +
                '<label>Password<input type="password" name="password" autocomplete="' + (register ? 'new-password' : 'current-password') + '" minlength="8" placeholder="' + (register ? 'At least 8 characters' : 'Enter your password') + '" required></label>' +
                (!register ? '<div class="bt-account-form-row"><label class="bt-account-check"><input type="checkbox" name="remember"> Keep me signed in</label><button type="button" class="bt-account-text-button" onclick="showAccountNotice(\'Password recovery will be available when secure account services are connected. Please contact our team for help.\')">Forgot password?</button></div>' : '<label class="bt-account-check bt-account-terms"><input type="checkbox" name="terms" required> I agree to the <a href="?page=terms" onclick="event.preventDefault();navigateTo(\'terms\')">Terms</a> and <a href="?page=privacy" onclick="event.preventDefault();navigateTo(\'privacy\')">Privacy Policy</a>.</label>') +
                '<div class="bt-account-notice" id="accountAccessNotice" role="status" aria-live="polite" hidden></div>' +
                '<button class="bt-account-submit" type="submit">' + (register ? 'Create account' : 'Log in') + ' <i class="fas fa-arrow-right"></i></button></form>' +
                '<p class="bt-account-switch">' + (register ? 'Already have an account? <button type="button" onclick="navigateTo(\'account\',\'login\')">Log in</button>' : 'New to Bali Trans? <button type="button" onclick="navigateTo(\'account\',\'register\')">Create an account</button>') + '</p>' +
                '<div class="bt-account-divider"><span>or</span></div><button class="bt-account-guest-button" type="button" onclick="navigateTo(\'account\',\'dashboard\')">Continue as guest</button>' +
                '<p class="bt-account-security"><i class="fas fa-lock"></i> Your password will not be stored in this website preview.</p></div></div>' +
                '<aside class="bt-account-side"><div class="bt-account-side-icon"><i class="fas fa-compass"></i></div><h2>Your Bali plans, all in one place.</h2><p>Keep track of favourite tours, recently viewed experiences, booking enquiries and reviews.</p><div class="bt-account-side-list"><span><i class="fas fa-check-circle"></i> Save tours to your wishlist</span><span><i class="fas fa-check-circle"></i> Review your trip activity</span><span><i class="fas fa-check-circle"></i> Find help with a booking</span></div></aside></section></main>';
        }

        function filterMemberOrders(status,button){document.querySelectorAll('.bt-member-order-filters button').forEach(function(item){item.classList.toggle('is-active',item===button);});var empty=document.getElementById('memberOrderEmpty');if(!empty)return;var messages={all:['Belum ada pesanan','Pesanan perjalanan Anda akan tercatat di sini setelah sistem pemesanan terhubung.'],process:['Tidak ada pesanan yang sedang diproses','Status pemesanan aktif akan tampil di bagian ini.'],done:['Belum ada pesanan selesai','Setelah perjalanan selesai, Anda dapat memberikan ulasan dari detail pesanan.'],cancel:['Tidak ada pesanan dibatalkan','Pesanan yang dibatalkan akan tercatat di sini.'],refund:['Belum ada pengajuan refund','Status pengembalian dana akan dapat dipantau dari bagian ini.']};var copy=messages[status]||messages.all;empty.querySelector('strong').textContent=copy[0];empty.querySelector('p').textContent=copy[1];}

function submitAccountAccess(event, action) {
            event.preventDefault();
            var form = event.currentTarget;
            var notice = document.getElementById('accountAccessNotice');
            if (!form || !form.reportValidity() || !notice) return;
            notice.hidden = false;
            notice.className = 'bt-account-notice';
            notice.textContent = action === 'register'
                ? 'The registration page is ready, but secure account creation is not connected yet. Your details have not been sent or saved. Please continue as a guest for now.'
                : 'Secure sign-in is not connected yet. Your password has not been sent or saved. You can continue as a guest or contact our team.';
        }

        function showAccountNotice(message) {
            var notice = document.getElementById('accountAccessNotice');
            if (!notice) return;
            notice.hidden = false;
            notice.className = 'bt-account-notice';
            notice.textContent = message;
        }

        function renderGuestDashboard(user) {
            var wishlist = Array.isArray(wishlistState) ? wishlistState : [];
            var recent = [];
            try {
                var recentIds = JSON.parse(localStorage.getItem('baliTransRecentlyViewed') || '[]');
                recent = recentIds.map(function(id) { return BALI_PACKAGES.find(function(pkg) { return pkg.id === id; }); }).filter(Boolean);
            } catch (e) { recent = []; }
            var savedReviews = [];
            try { savedReviews = JSON.parse(localStorage.getItem('baliTransReviews') || '[]'); if (!Array.isArray(savedReviews)) savedReviews = []; } catch (e) { savedReviews = []; }
            function emptyCard(icon, title, copy, action, label) {
                return '<div class="bt-dashboard-empty"><span><i class="fas ' + icon + '"></i></span><h3>' + title + '</h3><p>' + copy + '</p><button type="button" onclick="' + action + '">' + label + ' <i class="fas fa-arrow-right"></i></button></div>';
            }
            var wishlistHtml = wishlist.length ? '<div class="bt-dashboard-item-list">' + wishlist.map(function(pkg) { return '<article class="bt-dashboard-item"><img src="' + (pkg.heroImage || '') + '" alt=""><div><h3>' + pkg.title + '</h3><p>' + (pkg.location || 'Bali, Indonesia') + '</p><button type="button" onclick="navigateTo(\'detail\',\'' + pkg.id + '\')">View trip</button></div></article>'; }).join('') + '</div>' : emptyCard('fa-heart', 'Your wishlist is empty', 'Save tours and experiences here while planning your trip.', "navigateTo('packages')", 'Explore tours');
            var recentHtml = recent.length ? '<div class="bt-dashboard-item-list">' + recent.slice(0, 3).map(function(pkg) { return '<article class="bt-dashboard-item"><img src="' + (pkg.heroImage || '') + '" alt=""><div><h3>' + pkg.title + '</h3><p>' + (pkg.location || 'Bali, Indonesia') + '</p><button type="button" onclick="navigateTo(\'detail\',\'' + pkg.id + '\')">Continue exploring</button></div></article>'; }).join('') + '</div>' : emptyCard('fa-clock', 'Nothing viewed recently', 'Tours you open will appear here for easy access.', "navigateTo('packages')", 'Browse experiences');
            var reviewsHtml = savedReviews.length ? '<div class="bt-dashboard-empty"><span><i class="fas fa-star"></i></span><h3>Your reviews</h3><p>You have ' + savedReviews.length + ' saved review item(s).</p><button type="button" onclick="navigateTo(\'contact\')">Manage reviews</button></div>' : emptyCard('fa-star', 'Your reviews will appear here', 'After your trip, you can share feedback about your experience.', "navigateTo('contact')", 'Contact our team');
            return '<main class="bt-account-page bt-dashboard-page"><section class="bt-account-hero"><div class="bt-account-hero-inner"><p class="bt-account-kicker">BALI TRANS · GUEST AREA</p><h1>Your travel dashboard</h1><p>Keep your Bali trip ideas and enquiries together.</p><div class="bt-dashboard-hero-actions"><button type="button" onclick="navigateTo(\'packages\')">Explore tours <i class="fas fa-arrow-right"></i></button><button type="button" class="bt-dashboard-logout" onclick="navigateTo(\'account\',\'login\')">Account access</button></div></div></section>' +
                '<section class="bt-dashboard-main"><aside class="bt-dashboard-sidebar"><div class="bt-dashboard-profile"><span class="bt-dashboard-avatar"><i class="fas fa-user"></i></span><div><strong>' + (user && user.name ? user.name : 'Guest traveller') + '</strong><small>' + (user && user.email ? user.email : 'Browsing as a guest') + '</small></div></div><nav aria-label="Dashboard navigation"><a href="#dashboard-bookings"><i class="fas fa-suitcase"></i> My bookings</a><a href="#dashboard-wishlist"><i class="fas fa-heart"></i> Wishlist <span>' + wishlist.length + '</span></a><a href="#dashboard-reviews"><i class="fas fa-star"></i> My reviews</a><a href="#dashboard-recent"><i class="fas fa-clock"></i> Recently viewed</a><button type="button" onclick="navigateTo(\'contact\')"><i class="fas fa-headset"></i> Help & support</button></nav></aside>' +
                '<div class="bt-dashboard-content"><div class="bt-dashboard-welcome"><div><p class="bt-account-kicker">YOUR BALI TRANS</p><h2>Welcome, ' + (user && user.name ? user.name.split(' ')[0] : 'traveller') + '</h2><p>Your saved items and recent activity are collected here on this device.</p></div><span class="bt-dashboard-guest-tag">Guest access</span></div>' +
                '<div class="bt-dashboard-stats"><a href="#dashboard-bookings"><span><i class="fas fa-suitcase"></i></span><strong>—</strong><small>Bookings</small></a><a href="#dashboard-wishlist"><span><i class="fas fa-heart"></i></span><strong>' + wishlist.length + '</strong><small>Wishlist</small></a><a href="#dashboard-reviews"><span><i class="fas fa-star"></i></span><strong>' + savedReviews.length + '</strong><small>Reviews</small></a></div>' +
                '<section class="bt-dashboard-section" id="dashboard-bookings"><div class="bt-dashboard-section-head"><div><h2>Pesanan Saya</h2><p>Pantau status perjalanan dan pengajuan pengembalian dana.</p></div></div><div class="bt-member-order-filters"><button type="button" class="is-active" data-order-filter="all" onclick="filterMemberOrders(&quot;all&quot;,this)">Semua</button><button type="button" data-order-filter="process" onclick="filterMemberOrders(&quot;process&quot;,this)">Diproses</button><button type="button" data-order-filter="done" onclick="filterMemberOrders(&quot;done&quot;,this)">Selesai</button><button type="button" data-order-filter="cancel" onclick="filterMemberOrders(&quot;cancel&quot;,this)">Dibatalkan</button><button type="button" data-order-filter="refund" onclick="filterMemberOrders(&quot;refund&quot;,this)">Refund</button></div><div class="bt-member-order-empty" id="memberOrderEmpty"><span><i class="fas fa-suitcase-rolling"></i></span><strong>Belum ada pesanan</strong><p>Pesanan perjalanan Anda akan tercatat di sini setelah sistem pemesanan terhubung.</p><button type="button" onclick="navigateTo(&quot;packages&quot;)">Jelajahi paket tour <i class="fas fa-arrow-right"></i></button></div></section>' +
                '<section class="bt-dashboard-section" id="dashboard-wishlist"><div class="bt-dashboard-section-head"><div><h2>My wishlist</h2><p>Tours and experiences you want to remember.</p></div><button type="button" onclick="navigateTo(\'packages\')">Explore more</button></div>' + wishlistHtml + '</section>' +
                '<section class="bt-dashboard-section" id="dashboard-reviews"><div class="bt-dashboard-section-head"><div><h2>My reviews</h2><p>Your feedback and travel memories.</p></div></div>' + reviewsHtml + '</section>' +
                '<section class="bt-dashboard-section" id="dashboard-recent"><div class="bt-dashboard-section-head"><div><h2>Recently viewed</h2><p>Pick up where you left off.</p></div></div>' + recentHtml + '</section>' +
                '<section class="bt-dashboard-support"><span><i class="fas fa-headset"></i></span><div><h2>Need help with a trip?</h2><p>Send our team your service, travel date and booking details so we can help.</p></div><button type="button" onclick="navigateTo(\'contact\')">Contact support</button></section></div></section></main>';
        }
        function renderOrderConfirmationView(){
          return '<main class="bt-support-page bt-support-confirmation">' +
            renderSupportPageHero('Konfirmasi Pesanan', 'Kirim referensi pemesanan agar tim Bali Trans dapat membantu memeriksa status perjalanan Anda.', 'Konfirmasi pesanan') +
            '<section class="bt-support-section"><div class="bt-support-container bt-confirmation-layout">' +
              '<div class="bt-confirmation-intro"><p class="bt-support-eyebrow">BOOKING ASSISTANCE</p><h2>Periksa informasi pesanan Anda.</h2><p>Siapkan detail yang digunakan saat melakukan pemesanan agar tim kami dapat menindaklanjuti permintaan dengan lebih mudah.</p>' +
                '<div class="bt-confirmation-steps"><div><span><i class="fas fa-hashtag" aria-hidden="true"></i></span><p><strong>Nomor referensi</strong><small>Gunakan kode referensi pada pesan atau dokumen pemesanan.</small></p></div><div><span><i class="fas fa-address-card" aria-hidden="true"></i></span><p><strong>Kontak pemesan</strong><small>Masukkan email atau nomor WhatsApp yang digunakan saat memesan.</small></p></div><div><span><i class="fas fa-headset" aria-hidden="true"></i></span><p><strong>Tindak lanjut tim</strong><small>Tim Bali Trans akan membantu setelah permintaan diterima.</small></p></div></div>' +
                '<div class="bt-confirmation-support"><i class="fas fa-circle-info" aria-hidden="true"></i><p>Belum memiliki nomor referensi? <button type="button" onclick="navigateTo(\'contact\')">Hubungi tim kami</button>.</p></div>' +
              '</div>' +
              '<form id="btOrderConfirmationForm" class="bt-confirmation-form" onsubmit="submitOrderConfirmation(event)"><span class="bt-confirmation-form-icon"><i class="fas fa-clipboard-check" aria-hidden="true"></i></span><h2>Detail pemesanan</h2><p class="bt-confirmation-form-intro">Isi informasi berikut untuk permintaan konfirmasi.</p>' +
                '<label class="bt-support-field"><span>Nomor referensi pesanan <b>*</b></span><input name="reference" required placeholder="Contoh: BT-2026-0001" autocomplete="off"></label>' +
                '<label class="bt-support-field"><span>Email atau nomor WhatsApp <b>*</b></span><input name="contact" required placeholder="Email / +62..." autocomplete="email"></label>' +
                '<div id="btOrderConfirmationNotice" class="bt-confirmation-notice hidden" role="status" aria-live="polite"></div>' +
                '<button type="submit" class="bt-confirmation-submit">Kirim permintaan konfirmasi <i class="fas fa-arrow-right" aria-hidden="true"></i></button>' +
                '<p class="bt-confirmation-disclaimer"><i class="fas fa-info-circle" aria-hidden="true"></i> Form ini merupakan tampilan awal. Pengiriman dan pemeriksaan otomatis akan aktif setelah backend terhubung.</p>' +
              '</form>' +
            '</div></section></main>';
        }
        function submitOrderConfirmation(event){event.preventDefault();var form=event.currentTarget;if(!form||!form.reportValidity())return;var notice=document.getElementById('btOrderConfirmationNotice');if(!notice)return;notice.classList.remove('hidden');notice.textContent='Form konfirmasi sudah disiapkan, tetapi belum dikirim atau disimpan karena sistem backend belum terhubung. Silakan hubungi tim Bali Trans melalui halaman Kontak.';}
function submitContactEnquiry(event) {
            event.preventDefault();
            const form = document.getElementById('contactEnquiryForm');
            if (!form || !form.reportValidity()) return;
            const data = new FormData(form);
            const message = [
                'Halo Bali Trans, saya ingin menanyakan layanan.',
                'Nama: ' + data.get('name'),
                'Email: ' + data.get('email'),
                'WhatsApp: ' + (data.get('phone') || 'Tidak dicantumkan'),
                'Layanan: ' + data.get('service'),
                'Rencana tanggal: ' + (data.get('date') || 'Belum ditentukan'),
                'Pertanyaan: ' + data.get('message')
            ].join('\\n');
            const contactNumber = window.BALI_TRANS_WHATSAPP_NUMBER || '';
            if (!contactNumber) {
                showToast('Formulir belum dapat dikirim karena alamat penerima belum dikonfigurasi. Silakan hubungi layanan pelanggan.');
                return;
            }
            window.open('https://wa.me/' + contactNumber.replace(/[^0-9]/g, '') + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
        }\n');
            const contactNumber = window.BALI_TRANS_WHATSAPP_NUMBER || '';
            if (!contactNumber) {
                showToast('WhatsApp contact is temporarily unavailable. Please try again shortly.');
                return;
            }
            window.open('https://wa.me/' + contactNumber.replace(/[^0-9]/g, '') + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
        }
