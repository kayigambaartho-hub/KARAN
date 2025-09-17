
import React from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS, PAYMENT_METHODS } from '../constants';

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex justify-center text-brand-yellow">
    {[...Array(5)].map((_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-brand-yellow' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.366 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.539 1.118l-3.365-2.446a1 1 0 00-1.175 0l-3.365 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.049 2.927z" />
      </svg>
    ))}
  </div>
);


const HomePage: React.FC = () => {
  return (
    <div>
      <section className="relative h-[60vh] bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/1600/900?image=1074')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="text-center text-white p-4">
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4">Welcome to KARAN PETTROLEUM LTD</h1>
            <p className="text-lg md:text-2xl font-body font-semibold text-brand-yellow">Fuel your journey with speed, trust, and quality.</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-heading font-bold text-brand-blue mb-4">Your Reliable Partner on the Road</h2>
          <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed mb-8">
            KARAN PETTROLEUM LTD is more than just a place to refuel your vehicle. We are a community hub dedicated to providing top-tier fuel, excellent customer service, and convenient amenities to make your stop as pleasant and efficient as possible.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/services" className="bg-brand-yellow text-brand-blue font-bold py-3 px-8 rounded-full hover:bg-yellow-300 transition-colors duration-300 shadow-lg">
              Explore Our Services
            </Link>
             <a href="https://www.google.com/maps/search/?api=1&query=KG+36+St,+Kigali" target="_blank" rel="noopener noreferrer" className="bg-transparent border-2 border-brand-blue text-brand-blue font-bold py-3 px-8 rounded-full hover:bg-brand-blue hover:text-white transition-colors duration-300 shadow-lg">
              Get Directions
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="text-center md:text-left">
                      <h3 className="text-2xl font-heading font-bold text-brand-blue mb-4">Today's Fuel Prices</h3>
                      <div className="space-y-2">
                          <p className="text-lg text-gray-700"><strong>Petrol:</strong> RWF 1,822 / L</p>
                          <p className="text-lg text-gray-700"><strong>Diesel:</strong> RWF 1,655 / L</p>
                      </div>
                  </div>
                   <div className="bg-brand-yellow p-6 rounded-lg shadow-lg text-center">
                      <h3 className="text-2xl font-heading font-bold text-brand-blue mb-2">Special Offer!</h3>
                      <p className="text-lg text-brand-blue">Get a <strong>10% discount</strong> on our premium car wash service today!</p>
                  </div>
              </div>
          </div>
      </section>

      <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
              <div className="text-center mb-12">
                  <h2 className="text-3xl font-heading font-bold text-brand-blue">What Our Customers Say</h2>
                  <p className="mt-2 text-gray-600">Real feedback from our valued clients.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {TESTIMONIALS.map((testimonial, index) => (
                      <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
                          <StarRating rating={testimonial.rating} />
                          <p className="text-gray-600 italic my-4">"{testimonial.quote}"</p>
                          <p className="font-bold text-brand-blue">- {testimonial.name}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
              <div className="text-center mb-12">
                  <h2 className="text-3xl font-heading font-bold text-brand-blue">Flexible Payment Options</h2>
                  <p className="mt-2 text-gray-600">We support various payment methods for your convenience.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                  {PAYMENT_METHODS.map((method) => (
                      <div key={method.title} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center">
                          <div className="mb-4">{method.icon}</div>
                          <h3 className="text-xl font-heading font-bold text-brand-blue mb-2">{method.title}</h3>
                          <p className="text-gray-600 font-body">{method.description}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

    </div>
  );
};

export default HomePage;
