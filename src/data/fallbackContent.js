export const FALLBACK_CONTENT = {
  site: {
    brandName: 'KOROL',
    brandTagline: 'Connected EV fast charging — smart dual-port towers, covered hubs, and live telemetry.',
    logoUrl: ''
  },
  home: {
    hero: {
      eyebrow: 'KOROL Dual-Port DC Network',
      title: 'Tap. Plug. Charge at 240 kW.',
      subtitle:
        'Dual-port liquid-cooled fast chargers with live touchscreen telemetry, NFC tap-to-start, and illuminated port handshake under weather-shielded canopies.',
      button1Label: 'Explore Charging Hub →',
      button2Label: 'Supported EVs'
    },
    stats: [
      { value: '240 kW Max', label: 'Dual-port CCS2 fast tower' },
      { value: 'BIS & CMVR', label: 'Certified Made-for-India hardware' },
      { value: 'OCPP 2.0.1', label: 'Open CMS & OCPI roaming ready' },
      { value: '99.4% Uptime', label: 'Liquid-cooled 24/7 telemetry' }
    ],
    partners: {
      eyebrow: 'Trusted By',
      title: 'Powering Industry Leaders',
      items: [
        { name: 'Nexus Learn', logoUrl: '', url: '' },
        { name: 'Buy Brands', logoUrl: '', url: '' },
        { name: 'PBC', logoUrl: '', url: '' },
        { name: 'Thazham VR', logoUrl: '', url: '' },
        { name: 'Yavilo Robotics', logoUrl: '', url: '' },
        { name: 'Trevoli', logoUrl: '', url: '' }
      ]
    },
    features: {
      eyebrow: 'Inside the Station',
      title: 'Built around every detail you see on screen.',
      subtitle:
        'From the backlit touchscreen and glowing cyan holsters to the sheltered sunset canopy — engineered for friction-free sessions.',
      items: [
        {
          title: 'Interactive touchscreen UI',
          text: 'Glanceable charge progress, live kilowatt output, and connector readiness right on the tower face.'
        },
        {
          title: 'NFC tap-to-charge',
          text: 'Tap your card, phone, or KOROL pass on the illuminated side reader to unlock the holster instantly.'
        },
        {
          title: 'Dual illuminated holsters',
          text: 'Twin CCS2 ports with cyan LED rings guide you straight to the active gun, day or dusk.'
        },
        {
          title: 'Covered canopy bays',
          text: 'Overhead recessed lighting and weather protection keep drivers, cables, and charge ports comfortable.'
        }
      ]
    },
    chargingStations: {
      eyebrow: 'Canopy Hardware',
      title: 'Four power levels. One signature tower.',
      subtitle:
        'Whether deployed beneath a highway sunset canopy or inside an urban parking deck, every KOROL unit delivers clean, predictable speed.',
      items: [
        {
          power: '240 kW',
          title: 'KOROL Blaze Ultra 240',
          desc: 'Liquid-cooled dual-gun CCS2 tower powering 800V SUVs, highway corridors, and commercial e-buses.',
          imageUrl: '/assets/images/1792569566392-k1.png'
        },
        {
          power: '180 kW',
          title: 'KOROL Storm DC 180',
          desc: 'High-turnover dual-bay fast charging built for retail plazas, malls, and city hubs.',
          imageUrl: '/assets/images/1792569601109-k3.png'
        },
        {
          power: '120 kW',
          title: 'KOROL Fleet DC 120',
          desc: 'Balanced rapid top-ups for Tata, Mahindra, MG, BYD fleets, taxis, and delivery vans.',
          imageUrl: '/assets/images/1792569639369-k2.png'
        },
        {
          power: '22 kW / 7.4 kW',
          title: 'KOROL Flow AC',
          desc: 'Compact Type-2 & LEVAC pedestal for workplaces, apartments, hotels, and 2W/3W/4W stays.',
          imageUrl: '/assets/images/1792569654450-k5.png'
        }
      ]
    },
    charging: {
      eyebrow: 'Energy Delivery',
      title: 'From holster unlock to live cable pulse.',
      subtitle:
        "Adaptive power electronics match your vehicle's battery curve from the first millisecond of handshake.",
      items: [
        {
          title: 'Dual-port DC fast towers',
          text: 'Dynamic power sharing feeds up to 240 kW to a single SUV or splits output cleanly across two adjacent bays without tripping site breakers.',
          linkLabel: 'Deploy a DC bay →'
        },
        {
          title: 'Smart destination AC',
          text: 'Sleek networked pedestals for offices, apartments, and fleet depots where vehicles dwell longer between shifts.',
          linkLabel: 'Explore site options →'
        }
      ]
    },
    app: {
      eyebrow: 'KOROL Connect App',
      title: 'Mirror the tower screen in your hand.',
      subtitle:
        'Watch the exact kilowatt flow, lock status, and estimated departure time from anywhere while your EV tops up under the canopy.',
      phoneEyebrow: 'Live Bay Telemetry',
      phoneTitle: 'Bay 02 · SUV Connected',
      phoneDesc: '240 kW Dual-Port DC · Cyan Lock Verified',
      phoneStation: 'KOROL Sunset Canopy Hub',
      phoneStationType: 'Holster B active · Ready for power',
      phoneButton: 'Start live charge demo',
      benefits: [
        { title: 'Live bay availability', text: 'See open cyan holsters and real-time kW capacity before arriving.' },
        { title: 'Tap or remote start', text: 'Unlock the connector with NFC at the tower or a single swipe in the app.' },
        { title: 'Real-time cable telemetry', text: 'Monitor battery % curve, cable temperature, and delivered kWh live.' },
        { title: 'Seamless auto-billing', text: 'Instant digital receipts and unified fleet invoicing on session completion.' }
      ]
    },
    technology: {
      eyebrow: 'Engineering Inside',
      title: 'Precision hardware behind the glow.',
      items: [
        {
          eyebrow: '01 / Cyan Telemetry',
          title: 'Port & holster status rings',
          text: 'High-visibility cyan LED halos confirm standby, secure gun seating, and active high-voltage handshake at a glance.'
        },
        {
          eyebrow: '02 / Thermal Cable',
          title: 'Liquid-cooled energy line',
          text: 'Lightweight, flexible cabling carries sustained 240 kW current smoothly across the bay without heavy operator strain.'
        },
        {
          eyebrow: '03 / Canopy Microgrid',
          title: 'Dusk-to-dawn shelter',
          text: 'Architectural steel canopies combine recessed bay illumination with optional solar and battery-buffered peak shaving.'
        }
      ]
    },
    testimonials: {
      eyebrow: 'Field Reports',
      title: 'Trusted by drivers & site operators.',
      items: [
        {
          quote:
            'Pulling under the lit canopy at dusk and tapping straight onto the tower screen takes ten seconds. The cable reaches our SUVs effortlessly.',
          initials: 'MR',
          name: 'M. Reyes',
          role: 'EV Fleet Director'
        },
        {
          quote:
            'Seeing the cyan port ring lock in and tracking the kW curve on my phone while grabbing coffee makes highway fast charging stress-free.',
          initials: 'AK',
          name: 'A. Kaur',
          role: 'Electric SUV Owner'
        },
        {
          quote:
            'KOROL handled the canopy structural layout, 240 kW tower installation, and cloud telemetry commissioning end to end.',
          initials: 'JT',
          name: 'J. Thompson',
          role: 'Commercial Hub Manager'
        }
      ]
    },
    cta: {
      eyebrow: 'Deploy KOROL Hardware',
      title: 'Bring this canopy hub to your location.',
      subtitle:
        "Operating a commercial parking lot, highway plaza, or EV fleet depot? Let's scope your dual-port DC installation.",
      button1Label: 'Request Site Survey →',
      button2Label: 'See Supported EVs'
    },
    vehicles: { buttonLabel: 'Partner with us →' }
  },
  vehicles: {
    hero: {
      eyebrow: 'Supported Vehicles',
      title: 'Ready for SUVs, sedans & fleets.',
      subtitle:
        'Every KOROL dual-port tower automatically negotiates voltage and amperage to match the vehicle plugged into the bay.',
      items: [
        {
          name: 'Electric SUVs & Crossovers',
          desc: 'Full 400V and 800V architecture support — rapid 10% to 80% highway top-ups under our sheltered bays.',
          tag: 'Up to 240 kW'
        },
        {
          name: 'City Sedans & Hatchbacks',
          desc: 'Intelligent charge-curve matching protects battery health during quick mid-day urban sessions.',
          tag: 'CCS2 Smart Lock'
        },
        {
          name: 'Ride-Hailing & Taxi Fleets',
          desc: 'Dual-gun towers minimize dwell time with instant NFC fleet pass authentication and split billing.',
          tag: 'Fleet Priority'
        },
        {
          name: 'Last-Mile Cargo Vans',
          desc: 'Flexible long-reach cables comfortably serve side, rear, and front-mounted commercial ports.',
          tag: 'Depot Ready'
        },
        {
          name: 'Executive Tourers',
          desc: 'Quiet, cleanly lit dusk-to-dawn canopy stops built for seamless intercity corridor travel.',
          tag: 'Highway Corridor'
        },
        {
          name: 'Urban Two & Three-Wheelers',
          desc: 'Companion AC & compact DC adapters keep light electric mobility connected on the same hub.',
          tag: 'Multi-Mode Hub'
        }
      ]
    },
    cta: {
      subtitle:
        'We partner with commercial property owners, fleet depots, and regional operators to deploy dual-port EV charging canopies.'
    }
  },
  charging: {
    process: {
      eyebrow: 'From Blueprint to Live Bay',
      title: 'How your canopy hub goes live.',
      items: [
        {
          eyebrow: '01 / Survey',
          title: 'Power & canopy layout',
          text: 'We evaluate grid capacity, bay turning radii, and canopy placement for smooth drive-in cable reach.'
        },
        {
          eyebrow: '02 / Build',
          title: 'Tower & steel install',
          text: 'Certified civil works, matte-black dual-port tower mounting, overhead lighting, and underground conduit.'
        },
        {
          eyebrow: '03 / Commission',
          title: 'Handshake & live telemetry',
          text: 'Full load testing with real EVs, touchscreen & NFC activation, and 24/7 cloud diagnostics handover.'
        }
      ]
    }
  },
  business: {
    hero: {
      eyebrow: 'Commercial Hubs',
      title: 'Built for high-uptime sites & fleets.',
      subtitle: 'Turn open parking bays into sleek, revenue-generating fast-charging canopies.',
      benefits: [
        {
          title: 'Retail & plaza owners',
          text: 'Attract EV SUV drivers with a bright, weather-protected canopy hub and effortless tap-to-charge.'
        },
        {
          title: 'Fleet depot operators',
          text: 'High-speed dual-port towers engineered for rapid shift turnarounds and automated depot load management.'
        },
        {
          title: 'Highway hospitality',
          text: 'Dusk-to-dawn illuminated bays give long-distance travelers a safe, premium 240 kW stop.'
        },
        {
          title: 'Turnkey O&M partners',
          text: 'Remote diagnostics, automated firmware updates, and modular power cabinets simplify uptime.'
        }
      ]
    },
    form: { eyebrow: 'Site Enquiry', title: 'Scope your charging hub.' }
  },
  about: {
    hero: {
      eyebrow: 'About KOROL',
      title: 'Charging that feels effortless.',
      subtitle:
        'We design hardware, canopies, and connected software as one cohesive experience — so plugging in feels as natural as parking.',
      values: [
        {
          eyebrow: '01 / Ergonomics',
          title: 'Zero cable struggle',
          text: 'Balanced holsters and flexible liquid-cooled lines make reaching any vehicle port clean and intuitive.'
        },
        {
          eyebrow: '02 / Clarity',
          title: 'Visual feedback everywhere',
          text: 'From the tower screen to the cyan port halo and mobile app, you always know your session status.'
        },
        {
          eyebrow: '03 / Reliability',
          title: 'Built for every hour',
          text: 'Weather-sealed enclosures and illuminated canopies keep hubs dependable from midday sun to sunset.'
        }
      ]
    },
    mission: {
      eyebrow: 'Our Mission',
      title: 'Make every charge feel like the future.',
      text: 'By uniting industrial-grade 240 kW towers, clean architectural canopies, and live mobile telemetry, KOROL turns everyday EV charging into a seamless ritual.'
    }
  },
  footer: {
    brand: {
      name: 'KOROL',
      tagline: 'Connected EV fast charging — smart dual-port towers, covered hubs, and live telemetry.',
      socials: [
        { label: 'in', url: '#' },
        { label: 'X', url: '#' },
        { label: 'YT', url: '#' }
      ]
    },
    explore: {
      title: 'Explore',
      links: [
        { label: 'Supported EVs', nav: 'vehicles' },
        { label: 'Canopy Hardware', nav: 'charging' },
        { label: 'KOROL Connect', nav: 'app' }
      ]
    },
    company: {
      title: 'Company',
      links: [
        { label: 'About KOROL', nav: 'about' },
        { label: 'Commercial Hubs', nav: 'business' },
        { label: 'Site Enquiry', nav: 'contact' }
      ]
    },
    contact: {
      title: 'Get in touch',
      links: [
        { label: 'hello@korol.example', nav: 'contact' },
        { label: 'Scope a canopy hub', nav: 'contact' }
      ]
    },
    copyright: { name: 'KOROL', legal: 'Privacy · Terms' }
  }
};
