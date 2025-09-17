
import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-blue text-white">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-lg font-heading font-bold text-brand-yellow">KARAN PETROLEUM LTD</h3>
            <p className="mt-2 text-sm text-gray-300">
              Committed to clean, reliable energy and superior customer service in Rwanda.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-heading font-bold text-brand-yellow">Quick Links</h3>
            <ul className="mt-2 space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-gray-300 hover:text-white transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-heading font-bold text-brand-yellow">Legal</h3>
            <ul className="mt-2 space-y-2">
              <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors duration-300">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors duration-300">Cookie Policy</a></li>
              <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors duration-300">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} KARAN PETROLEUM LTD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
