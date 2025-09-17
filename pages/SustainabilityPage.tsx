import React from 'react';
import { Link } from 'react-router-dom';

const LpgIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.03 1.123 0 1.131.094 1.976 1.057 1.976 2.192V7.5M8.25 7.5h7.5M8.25 7.5v9.75H12M8.25 17.25h-1.5a1.5 1.5 0 01-1.5-1.5v-3.75a1.5 1.5 0 011.5-1.5h1.5M15.75 17.25h1.5a1.5 1.5 0 001.5-1.5v-3.75a1.5 1.5 0 00-1.5-1.5h-1.5M15.75 17.25H12m0 0V7.5" />
    </svg>
  );

const EvChargerIcon = () => (
<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l3.75-3.75m0 0h4.5m-4.5 0v4.5m11.25-1.5V6a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6v12a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-1.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12h-6" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 9l-3 6" />
</svg>
);


const SolarPanelIcon = () => (
<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1.5-1.5m0 0l-1.5 1.5m1.5-1.5V5.25m7.5 9.75l1.5-1.5m0 0l1.5 1.5m-1.5-1.5V5.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6.75h15M4.5 9.75h15M4.5 12.75h15" />
</svg>
);


const SUSTAINABILITY_INITIATIVES = [
    {
      icon: <LpgIcon />,
      title: "Promoting Cleaner Cooking Fuels",
      description: "We are expanding our Liquefied Petroleum Gas (LPG) storage and distribution network to provide a safer, cleaner, and more efficient cooking fuel alternative for homes and businesses across Rwanda.",
    },
    {
      icon: <EvChargerIcon />,
      title: "Powering the Future of Mobility",
      description: "We are investing in Electric Vehicle (EV) charging infrastructure, including innovative battery-swapping stations for electric bikes, supporting the shift towards sustainable transportation.",
    },
    {
      icon: <SolarPanelIcon />,
      title: "Harnessing Renewable Energy",
      description: "Our stations are progressively being equipped with solar panels to reduce our carbon footprint and reliance on the grid, generating clean energy for our operations.",
    },
];

const SustainabilityPage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[50vh] bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1629583622213-360d21b7104b?q=80&w=1470&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-brand-blue bg-opacity-60 flex items-center justify-center">
          <div className="text-center text-white p-4">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Committed to a Greener Future</h1>
            <p className="text-lg md:text-xl font-body max-w-3xl mx-auto">Leading Rwanda's energy transition with sustainable practices and clean energy solutions.</p>
          </div>
        </div>
      </section>

      {/* Our Commitment Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-heading font-bold text-brand-blue mb-4">Our Commitment to Sustainability</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At KARAN PETROLEUM LTD, we believe that progress and environmental responsibility go hand in hand. We are dedicated to reducing our environmental impact, supporting Rwanda's national energy goals, and ensuring the well-being of the communities we serve.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our strategy focuses on integrating sustainable practices into every aspect of our operations, from adopting renewable energy sources to promoting cleaner fuels. We are committed to a future where energy is not only reliable but also clean and sustainable.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <img src="https://images.unsplash.com/photo-1664227788414-3b47e5a7a7a3?q=80&w=1374&auto=format&fit=crop" alt="Electric vehicle charging station" className="rounded-lg shadow-xl w-full" />
            </div>
          </div>
        </div>
      </section>
      
      {/* Clean Energy Initiatives Section */}
      <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
              <div className="text-center mb-12">
                  <h2 className="text-3xl font-heading font-bold text-brand-blue">Our Clean Energy Initiatives</h2>
                  <p className="mt-2 text-gray-600">Pioneering sustainable solutions for a better tomorrow.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {SUSTAINABILITY_INITIATIVES.map((item, index) => (
                      <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center h-full">
                          <div className="mb-4">{item.icon}</div>
                          <h3 className="text-xl font-heading font-bold text-brand-blue mb-2">{item.title}</h3>
                          <p className="text-gray-600 font-body flex-grow">{item.description}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Safety & Certifications Section */}
       <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img src="https://images.unsplash.com/photo-1560969184-10fe8719e047?q=80&w=1470&auto=format&fit=crop" alt="Professionals in safety gear reviewing plans" className="rounded-lg shadow-xl w-full" />
            </div>
            <div>
              <h2 className="text-3xl font-heading font-bold text-brand-blue mb-4">Upholding the Highest Standards</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Safety and quality are the cornerstones of our operations. We adhere to the highest international safety and environmental standards to protect our customers, our team, and our planet.
              </p>
               <ul className="space-y-3 list-disc list-inside text-gray-700">
                <li><span className="font-semibold">ISO 9001:</span> Certified for Quality Management Systems.</li>
                <li><span className="font-semibold">ISO 14001:</span> Certified for Environmental Management Systems.</li>
                <li><span className="font-semibold">Continuous Training:</span> Regular safety and operational training for all staff.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-brand-blue text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">Partnering for a Sustainable Rwanda</h2>
          <p className="max-w-3xl mx-auto leading-relaxed mb-8">
            We actively seek partnerships with local communities and organizations to promote environmental awareness and support projects that contribute to a sustainable future. Together, we can make a difference.
          </p>
          <Link to="/contact" className="bg-brand-yellow text-brand-blue font-bold py-3 px-8 rounded-full hover:bg-yellow-300 transition-colors duration-300 shadow-lg">
            Get in Touch
          </Link>
        </div>
      </section>

    </div>
  );
};

export default SustainabilityPage;