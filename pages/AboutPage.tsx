import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-heading font-bold text-center text-brand-blue mb-12">Who We Are</h1>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img src="https://images.unsplash.com/photo-1613936311991-34a8174e4822?q=80&w=1470&auto=format&fit=crop" alt="Our modern and clean petrol station" className="rounded-lg shadow-xl w-full" />
          </div>
          <div>
            <h2 className="text-2xl font-heading font-bold text-brand-blue mb-4">Our History</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Founded over a decade ago, KARAN PETTROLEUM LTD started as a small, family-owned business with a simple goal: to provide reliable fuel services to the local community. Through years of dedication and a commitment to quality, we have grown into a trusted station known for our friendly staff and comprehensive services. We are proud to be a part of Kigali's journey, fueling its growth one vehicle at a time.
            </p>
            
            <div className="mt-8">
              <h3 className="text-xl font-heading font-bold text-brand-blue mb-3">Our Mission & Vision</h3>
              <ul className="space-y-3 list-disc list-inside text-gray-700">
                <li><span className="font-semibold">Mission:</span> To deliver exceptional service, high-quality products, and unparalleled convenience to every customer.</li>
                <li><span className="font-semibold">Vision:</span> To be the leading petrol station in Rwanda, recognized for our commitment to customer satisfaction, innovation, and community engagement.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;