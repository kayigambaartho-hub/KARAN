
import React from 'react';
import ServiceCard from '../components/ServiceCard';
import { SERVICES } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold text-brand-blue">Our Services</h1>
          <p className="mt-4 text-lg text-gray-600">Everything you need to keep you moving forward.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <ServiceCard 
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              subItems={service.subItems}
              cta={service.cta}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
