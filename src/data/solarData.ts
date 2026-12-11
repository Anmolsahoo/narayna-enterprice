export interface SolarService {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  badgeColor: 'orange' | 'green';
  iconName: 'home' | 'lightbulb' | 'droplet' | 'wrench';
  category: 'Residential' | 'Commercial' | 'Lighting & Heating' | 'Maintenance';
  capacityRange: string;
  warranty: string;
  highlights: string[];
}

export interface SolarPackage {
  id: string;
  name: string;
  category: 'Residential' | 'Commercial' | 'Lighting & Heating' | 'Maintenance';
  capacity: string;
  idealFor: string;
  monthlySavings: string;
  roofSpace: string;
  image: string;
  badge?: string;
  features: string[];
}

export const CORE_SERVICES: SolarService[] = [
  {
    id: 'rooftop-solar',
    title: 'Rooftop Solar Installation',
    shortDesc: 'Generate your own clean energy and reduce electricity bills.',
    fullDesc:
      'High-efficiency On-Grid, Off-Grid, and Hybrid rooftop PV systems engineered for homes, offices, and factories with full DISCOM net-metering and PM Surya Ghar subsidy support.',
    image: '/images/service-rooftop-solar.webp',
    badgeColor: 'orange',
    iconName: 'home',
    category: 'Residential',
    capacityRange: '1 kW – 500 kW+',
    warranty: '25 Years Panel Output',
    highlights: [
      'Tier-1 Mono-PERC & Bifacial TOPCon panels',
      'Hot-dip galvanized wind-resistant mounting',
      'Complete net-metering & subsidy documentation',
    ],
  },
  {
    id: 'solar-street-lighting',
    title: 'Solar Street Lighting',
    shortDesc: 'Efficient and sustainable lighting solutions.',
    fullDesc:
      'Standalone All-in-One and Semi-Integrated LED solar street lights with LiFePO4 batteries, dusk-to-dawn automation, and motion dimming for campuses, roads, and housing societies.',
    image: '/images/service-street-lighting.webp',
    badgeColor: 'green',
    iconName: 'lightbulb',
    category: 'Lighting & Heating',
    capacityRange: '12W – 90W LED',
    warranty: '5 Years System Warranty',
    highlights: [
      'High-lumen Philips/Osram LED chips',
      'Weatherproof IP65 aluminum housing',
      'Zero trenching or grid cabling required',
    ],
  },
  {
    id: 'solar-water-heating',
    title: 'Solar Water Heating',
    shortDesc: 'Cost-effective and eco-friendly hot water solutions.',
    fullDesc:
      'ETC (Evacuated Tube Collector) and FPC pressurized solar water heaters crafted from food-grade SS-304 stainless steel tanks for uninterrupted hot water in homes, hostels, and hotels.',
    image: '/images/service-water-heating.webp',
    badgeColor: 'orange',
    iconName: 'droplet',
    category: 'Lighting & Heating',
    capacityRange: '100 LPD – 5,000 LPD',
    warranty: '5 – 7 Years Tank Warranty',
    highlights: [
      'High-density PUF insulation retains heat overnight',
      'Optional electric backup thermostat for monsoon days',
      'Saves up to 1,500+ units of electricity annually',
    ],
  },
  {
    id: 'installation-maintenance',
    title: 'Installation & Maintenance',
    shortDesc: 'Professional setup and reliable after-sales support.',
    fullDesc:
      'Certified electrical commissioning, preventive AMC health checkups, panel cleaning, thermography diagnostics, and inverter servicing to keep your solar plant running at 99% uptime.',
    image: '/images/service-maintenance.webp',
    badgeColor: 'orange',
    iconName: 'wrench',
    category: 'Maintenance',
    capacityRange: 'All Plant Sizes',
    warranty: 'Annual AMC Plans',
    highlights: [
      'Scheduled module cleaning & torque checks',
      'String voltage & earthing safety testing',
      'Smart app generation monitoring & rapid fault dispatch',
    ],
  },
];

export const SOLAR_PACKAGES: SolarPackage[] = [
  {
    id: 'pkg-3kw-home',
    name: '3 kW Home On-Grid System',
    category: 'Residential',
    capacity: '3 kW',
    idealFor: '2–3 BHK Homes (₹3,000–₹4,000 bill)',
    monthlySavings: '₹3,500 / month',
    roofSpace: '240 sq.ft',
    image: '/images/service-rooftop-solar.webp',
    badge: 'Most Popular',
    features: ['6x 545W Mono-PERC Panels', '3 kW Smart Wi-Fi Inverter', 'PM Surya Ghar Subsidy Eligible'],
  },
  {
    id: 'pkg-5kw-villa',
    name: '5 kW Villa / Hybrid Solar',
    category: 'Residential',
    capacity: '5 kW',
    idealFor: 'Large Homes with ACs (₹5,500–₹7,000 bill)',
    monthlySavings: '₹6,000 / month',
    roofSpace: '400 sq.ft',
    image: '/images/hero-solar-house.webp',
    badge: 'Best Value',
    features: ['10x 550W Bifacial TOPCon', '5 kW On-Grid / Hybrid Ready', '25-Year Linear Power Warranty'],
  },
  {
    id: 'pkg-25kw-commercial',
    name: '25 kW Commercial Rooftop',
    category: 'Commercial',
    capacity: '25 kW',
    idealFor: 'Offices, Clinics, Showrooms & Schools',
    monthlySavings: '₹28,000 / month',
    roofSpace: '2,000 sq.ft',
    image: '/images/service-maintenance.webp',
    badge: '3-Year ROI',
    features: ['High-Yield 3-Phase String Inverter', 'Accelerated Depreciation Tax Benefit', 'Zero-Export / Net-Metering Ready'],
  },
  {
    id: 'pkg-street-light',
    name: '30W All-in-One Solar Street Light',
    category: 'Lighting & Heating',
    capacity: '30W LED + LiFePO4',
    idealFor: 'Societies, Farmhouses, Pathways & Streets',
    monthlySavings: '100% Grid-Free',
    roofSpace: 'Pole Mounted',
    image: '/images/service-street-lighting.webp',
    features: ['Auto Dusk-to-Dawn + PIR Motion Sensor', '3 Days Rainy-Day Battery Backup', 'Galvanized 5m/6m Pole Option'],
  },
  {
    id: 'pkg-water-200',
    name: '200 LPD ETC Solar Water Heater',
    category: 'Lighting & Heating',
    capacity: '200 Litres/Day',
    idealFor: 'Family of 4–6 Members',
    monthlySavings: '₹1,400 / month',
    roofSpace: '35 sq.ft',
    image: '/images/service-water-heating.webp',
    features: ['SS-304 Inner Tank', '3-Layer Borosilicate Vacuum Tubes', 'Hard-Water Compatible Coating'],
  },
  {
    id: 'pkg-amc-care',
    name: 'Annual Solar Health & AMC Plan',
    category: 'Maintenance',
    capacity: '1 kW – 500 kW',
    idealFor: 'Existing Rooftop & Ground-Mount Plants',
    monthlySavings: '+15% Yield Boost',
    roofSpace: 'On-Site Visit',
    image: '/images/service-maintenance.webp',
    badge: '99% Uptime',
    features: ['Quarterly Panel Wash & Inspection', 'Inverter & SPD Surge Check', 'Detailed Performance Report'],
  },
];

export interface ServiceGalleryPhoto {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  serviceTarget: string;
  badge: string;
  rating: string;
}

export const SERVICE_GALLERY_PHOTOS: ServiceGalleryPhoto[] = [
  {
    id: 'showcase-1',
    title: 'PM Surya Ghar Rooftop Solar',
    subtitle: 'Central & State Govt Subsidy Partner • Quality Panels',
    image: '/images/services/service-showcase-1.webp',
    serviceTarget: 'Rooftop Solar Installation',
    badge: 'Govt Subsidy',
    rating: '4.9',
  },
  {
    id: 'showcase-6',
    title: 'Commercial & Industrial Plant',
    subtitle: 'High-Yield Factory & Warehouse Solar Arrays',
    image: '/images/services/service-showcase-6.webp',
    serviceTarget: 'Commercial / Industrial Solar',
    badge: '3-Year ROI',
    rating: '4.9',
  },
  {
    id: 'showcase-2',
    title: 'Make Your Rooftop Work for You',
    subtitle: 'Smart Energy Solutions • Professional Guidance',
    image: '/images/services/service-showcase-2.webp',
    serviceTarget: 'Rooftop Solar Installation',
    badge: '100% Trusted',
    rating: '4.9',
  },
  {
    id: 'showcase-7',
    title: 'Hybrid Inverter & Lithium Battery',
    subtitle: '24/7 Backup Storage • Smart App Monitoring',
    image: '/images/services/service-showcase-7.webp',
    serviceTarget: 'Rooftop Solar Installation',
    badge: 'Smart Backup',
    rating: '4.8',
  },
  {
    id: 'showcase-3',
    title: 'Reliable Solar Products',
    subtitle: 'Lower Electricity Bills • Eco-Friendly Sustainability',
    image: '/images/services/service-showcase-3.webp',
    serviceTarget: 'Rooftop Solar Installation',
    badge: 'Top Rated',
    rating: '4.9',
  },
  {
    id: 'showcase-8',
    title: 'Solar Agricultural Water Pump',
    subtitle: 'Clean Irrigation Power • Zero Diesel Cost',
    image: '/images/services/service-showcase-8.webp',
    serviceTarget: 'Solar Water Heating',
    badge: 'Farm Solar',
    rating: '4.8',
  },
  {
    id: 'showcase-4',
    title: 'Invest Today, Benefit Tomorrow',
    subtitle: 'Solar Panel Installation & Smart Home Energy',
    image: '/images/services/service-showcase-4.webp',
    serviceTarget: 'Installation & Maintenance',
    badge: '25-Yr Output',
    rating: '4.9',
  },
  {
    id: 'showcase-9',
    title: 'Bifacial Ground-Mount Array',
    subtitle: 'Dual-Side Generation • Galvanized Steel Racking',
    image: '/images/services/service-showcase-9.webp',
    serviceTarget: 'Commercial / Industrial Solar',
    badge: 'High Yield',
    rating: '4.9',
  },
  {
    id: 'showcase-5',
    title: 'Power Your Home With Solar',
    subtitle: 'Energy Bill Savings • Professional Installation',
    image: '/images/services/service-showcase-5.webp',
    serviceTarget: 'Rooftop Solar Installation',
    badge: 'Bestseller',
    rating: '4.9',
  },
];

export const COMPANY_PHONE_DISPLAY = '+91-8018706904';
export const COMPANY_PHONE_E164 = '918018706904';
export const COMPANY_EMAIL = 'Narayanenterprisegroup@gmail.com';
export const COMPANY_HOURS = 'Mon – Sat: 9:00 AM – 7:00 PM';
export const COMPANY_ADDRESS = 'Near Hensaguda Bus Stop, Nischintapur, Soro, Balasore - 756045, Odisha';
