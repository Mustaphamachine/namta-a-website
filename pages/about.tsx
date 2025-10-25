import React from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About: React.FC = () => {
  return (
    <>
      <Head>
        <title>About Namta AI - Transforming Business with AI</title>
        <meta name="description" content="Learn about Namta AI's mission to transform business operations with practical, accessible AI tools that enhance productivity and drive growth." />
        <meta name="keywords" content="about Namta AI, AI company, business transformation, AI solutions, company mission" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="container-max text-center text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            About Namta AI
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto">
            Pioneering the future of business automation with intelligent AI solutions.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-8">
              Our Mission
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              At Namta AI, we believe in transforming business operations with practical, accessible AI tools that enhance productivity. 
              Our mission is to democratize artificial intelligence, making it available to businesses of all sizes and helping them 
              work smarter, not harder.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We combine cutting-edge AI technology with deep business understanding to create solutions that not only work 
              technically but also deliver real, measurable value to our clients. Our team of experts is dedicated to ensuring 
              that every AI implementation drives tangible results and sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at Namta AI.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-electric-blue text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Innovation</h3>
              <p className="text-gray-600">
                We continuously push the boundaries of what's possible with AI, staying at the forefront of technological advancement.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-electric-blue text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Collaboration</h3>
              <p className="text-gray-600">
                We work closely with our clients as partners, ensuring every solution is perfectly aligned with their goals.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-electric-blue text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Excellence</h3>
              <p className="text-gray-600">
                We are committed to delivering the highest quality solutions that exceed expectations and drive real results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Our Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A team of AI experts, data scientists, and business strategists working together to deliver exceptional results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-electric-blue to-blue-600 text-white rounded-lg p-6 mb-4">
                <h3 className="text-2xl font-bold">50+</h3>
                <p className="text-blue-100">Projects Completed</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-electric-blue to-blue-600 text-white rounded-lg p-6 mb-4">
                <h3 className="text-2xl font-bold">30+</h3>
                <p className="text-blue-100">Happy Clients</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-electric-blue to-blue-600 text-white rounded-lg p-6 mb-4">
                <h3 className="text-2xl font-bold">5+</h3>
                <p className="text-blue-100">Years Experience</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-electric-blue to-blue-600 text-white rounded-lg p-6 mb-4">
                <h3 className="text-2xl font-bold">24/7</h3>
                <p className="text-blue-100">Support Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-blue-600 to-electric-blue">
        <div className="container-max text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business with AI-powered solutions.
          </p>
          <a href="/contact" className="bg-white text-electric-blue hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
            Get In Touch
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
