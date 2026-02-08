import React from 'react';

interface TestimonialProps {
  name: string;
  company: string;
  role: string;
  content: string;
  avatar: string;
}

const TestimonialCard: React.FC<TestimonialProps> = ({ name, company, role, content, avatar }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-8 border border-gray-100">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-electric-blue to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
          {avatar}
        </div>
        <div className="ml-4">
          <h4 className="text-lg font-semibold text-gray-800">{name}</h4>
          <p className="text-sm text-gray-600">{role} at {company}</p>
        </div>
      </div>
      <p className="text-gray-700 leading-relaxed italic">"{content}"</p>
      <div className="flex text-electric-blue mt-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    </div>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Chukwuemeka Okonkwo",
      company: "TechFlow Solutions",
      role: "CEO",
      content: "Namta AI transformed our customer service with their intelligent chatbot. Response times improved by 80% and customer satisfaction skyrocketed. Their AI solutions are game-changing!",
      avatar: "CO"
    },
    {
      name: "Sarah Mitchell",
      company: "DataDrive Inc",
      role: "CTO",
      content: "The data insights platform from Namta AI helped us identify patterns we never knew existed. Our decision-making process is now data-driven and incredibly accurate.",
      avatar: "SM"
    },
    {
      name: "Olamide Adeyemi",
      company: "GrowthCorp",
      role: "Operations Director",
      content: "Their process automation solutions saved us 15 hours per week. The AI agents handle repetitive tasks flawlessly, allowing our team to focus on strategic initiatives.",
      avatar: "OA"
    },
    {
      name: "James Thompson",
      company: "InnovateLab",
      role: "Founder",
      content: "Namta AI built us a stunning website that converts visitors into customers. The AI-powered design recommendations were spot-on, and our online presence has never been stronger.",
      avatar: "JT"
    },
    {
      name: "Ngozi Eze",
      company: "ScaleUp Ventures",
      role: "VP of Technology",
      content: "The custom AI agents Namta AI developed for us are incredibly sophisticated. They understand our business context and provide personalized solutions that drive real results.",
      avatar: "NE"
    },
    {
      name: "Emily Rodriguez",
      company: "FutureTech",
      role: "Head of Innovation",
      content: "Working with Namta AI has been transformative. Their AI solutions are not just technically excellent but also perfectly aligned with our business goals. Highly recommended!",
      avatar: "ER"
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what business leaders are saying about our AI solutions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              name={testimonial.name}
              company={testimonial.company}
              role={testimonial.role}
              content={testimonial.content}
              avatar={testimonial.avatar}
            />
          ))}
        </div>
        
        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div className="bg-gradient-to-br from-electric-blue to-blue-600 rounded-xl p-6 text-white">
            <h3 className="text-3xl font-bold mb-2">98%</h3>
            <p className="text-blue-100">Client Satisfaction Rate</p>
          </div>
          <div className="bg-gradient-to-br from-electric-blue to-blue-600 rounded-xl p-6 text-white">
            <h3 className="text-3xl font-bold mb-2">50+</h3>
            <p className="text-blue-100">Successful Projects</p>
          </div>
          <div className="bg-gradient-to-br from-electric-blue to-blue-600 rounded-xl p-6 text-white">
            <h3 className="text-3xl font-bold mb-2">24/7</h3>
            <p className="text-blue-100">Support Available</p>
          </div>
          <div className="bg-gradient-to-br from-electric-blue to-blue-600 rounded-xl p-6 text-white">
            <h3 className="text-3xl font-bold mb-2">5★</h3>
            <p className="text-blue-100">Average Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
