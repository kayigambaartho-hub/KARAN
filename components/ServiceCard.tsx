
import React from 'react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  subItems: string[];
  cta: {
    text: string;
    link: string;
  };
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, subItems, cta }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center h-full">
      <div className="mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-heading font-bold text-brand-blue mb-2">{title}</h3>
      <p className="text-gray-600 font-body mb-6">{description}</p>
      
      <div className="flex-grow w-full px-4">
        <ul className="text-left text-gray-600 space-y-2 list-disc list-inside mb-6">
          {subItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <Link 
        to={cta.link} 
        className="mt-auto bg-brand-yellow text-brand-blue font-bold py-2 px-6 rounded-full hover:bg-yellow-300 transition-colors duration-300 shadow-md"
        aria-label={`${cta.text} for ${title}`}
      >
        {cta.text}
      </Link>
    </div>
  );
};

export default ServiceCard;
