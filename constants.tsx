
import React from 'react';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Sustainability', path: '/sustainability' },
  { name: 'Contact', path: '/contact' },
];

const FuelIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18V3H3zm15 3h-3V3h3v3zm-5 0h-3V3h3v3zM8 6H5V3h3v3zm10 12H6v-3h12v3zm0-5H6V8h12v5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12v3M12 12v3M15 12v3" />
    </svg>
);

const CarWashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 11h18M4 11V6a2 2 0 012-2h12a2 2 0 012 2v5M4 11v7a2 2 0 002 2h12a2 2 0 002-2v-7" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 15h.01M12 15h.01M16 15h.01" />
    </svg>
);

const SupermarketIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m-3 4a1 1 0 100-2 1 1 0 000 2zm-6 0a1 1 0 100-2 1 1 0 000 2z" />
    </svg>
);

const OilChangeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7.43 3 12 3c4.57 0 5.657 4.343 5.657 4.343a8 8 0 010 11.314z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const TireIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

export const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-8 w-8 text-white"} viewBox="0 0 24 24" fill="currentColor">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.521.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
);


export const SERVICES = [
  { 
    title: 'Fuel Supply', 
    description: 'High-quality Petrol, Diesel, and LPG to keep your engine running smoothly.',
    icon: <FuelIcon />,
    subItems: ['Petrol', 'Diesel', 'LPG'],
    cta: { text: 'Inquire Now', link: '/contact' }
  },
  { 
    title: 'Car Wash', 
    description: 'Automated and manual car wash services to make your vehicle shine.',
    icon: <CarWashIcon />,
    subItems: ['Exterior Wash', 'Interior Cleaning', 'Full Body Wash'],
    cta: { text: 'Book a Wash', link: '/contact' }
  },
  { 
    title: 'Mini Supermarket', 
    description: 'Grab snacks, drinks, and essentials on the go from our well-stocked store.',
    icon: <SupermarketIcon />,
    subItems: ['Cold Drinks & Snacks', 'Daily Essentials', 'Car Accessories'],
    cta: { text: 'See Offers', link: '/contact' }
  },
  { 
    title: 'Oil Change & Maintenance', 
    description: 'Quick and professional oil changes and basic maintenance checks.',
    icon: <OilChangeIcon />,
    subItems: ['Engine Oil Change', 'Brake Fluid Check', 'Battery Check'],
    cta: { text: 'Schedule Service', link: '/contact' }
  },
  { 
    title: 'Tire Pressure & Air Pump', 
    description: 'Free and easy-to-use air pumps to ensure your tires are safely inflated.',
    icon: <TireIcon />,
    subItems: ['Tire Pressure Check', 'Nitrogen Fill Available', 'Safety Tips'],
    cta: { text: 'Learn More', link: '/contact' }
  },
];

export const TESTIMONIALS = [
  {
    quote: "The best service in town! Quick, friendly, and they always have what I need. The car wash is a fantastic bonus.",
    name: "Aline U.",
    rating: 5,
  },
  {
    quote: "I trust KARAN PETROLEUM LTD with all my vehicles. Their fuel quality is top-notch and the staff are incredibly professional.",
    name: "John D.",
    rating: 5,
  },
  {
    quote: "The mini-supermarket is so convenient! I can refuel my car and grab groceries for dinner all in one stop. Lifesaver!",
    name: "Maria G.",
    rating: 4,
  },
];

const VisaMastercardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const MobileMoneyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2zM12 6V5m0 14v-2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 9.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-3.001 5S11 13 12 13s3 1.5 3 1.5" />
    </svg>
);

const CashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

export const PAYMENT_METHODS = [
  {
    title: 'Credit/Debit Cards',
    description: 'We accept Visa and Mastercard for fast and secure payments.',
    icon: <VisaMastercardIcon />,
  },
  {
    title: 'Mobile Money',
    description: 'Pay conveniently using MTN Mobile Money or Airtel Money.',
    icon: <MobileMoneyIcon />,
  },
  {
    title: 'Cash',
    description: 'Traditional cash payments are always welcome at our counters.',
    icon: <CashIcon />,
  },
];
