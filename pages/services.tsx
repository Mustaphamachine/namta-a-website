import React, { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import ServiceDetailModal from '../components/ServiceDetailModal';
import { services } from '../data/services';
import type { Service } from '../data/services';

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <>
      <Head>
        <title>Our AI Solutions - Namta AI</title>
        <meta name="description" content="Discover our comprehensive AI solutions including process automation, chatbots, data insights, social media management, paid ads, WhatsApp automation, GEO, and email marketing designed to transform your business." />
        <meta name="keywords" content="AI solutions, process automation, AI chatbots, data analytics, custom AI agents, business automation, social media management, paid ads, WhatsApp automation, GEO, email marketing" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-r from-blue-600 to-electric-blue">
        <div className="container-max text-center text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Our AI Solutions
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive AI-powered solutions designed to transform your business operations and drive growth.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.longDescription}
                icon={service.icon}
                onClick={() => setSelectedService(service)}
              />
            ))}
          </div>
        </div>
      </section>

      <ServiceDetailModal
        service={selectedService}
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
      />

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              How We Work
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proven process ensures successful AI implementation and maximum ROI for your business.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-electric-blue text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Discovery</h3>
              <p className="text-gray-600">
                We analyze your business processes and identify opportunities for AI integration.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-electric-blue text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Development</h3>
              <p className="text-gray-600">
                Our team builds custom AI solutions tailored to your specific needs and requirements.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-electric-blue text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Deployment</h3>
              <p className="text-gray-600">
                We implement and optimize your AI solutions with ongoing support and maintenance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-blue-600 to-electric-blue">
        <div className="container-max text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how our AI solutions can transform your business operations.
          </p>
          <a href="/contact" className="bg-white text-electric-blue hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
            Contact Us Today
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Services;
