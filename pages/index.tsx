import React, { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import ServiceDetailModal from '../components/ServiceDetailModal';
import Testimonials from '../components/Testimonials';
import { services } from '../data/services';
import type { Service } from '../data/services';

const Home: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <>
      <Head>
        <title>Namta AI — Automate Smarter. Grow Faster.</title>
        <meta
          name="description"
          content="AI-powered marketing and automation solutions for growing businesses."
        />
      </Head>

      <Navbar />
      <Hero />

      {/* SERVICES */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We help businesses grow using AI-powered marketing,
              automation, and conversion systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.shortDescription}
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

      <Testimonials />
      <Footer />
    </>
  );
};

export default Home;
