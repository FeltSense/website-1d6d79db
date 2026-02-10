'use client';

import Image from 'next/image';
import { CheckCircle, Clock, Shield, Heart, Sparkles, Users } from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    icon: Sparkles,
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with teeth whitening, veneers, and aesthetic treatments that boost your confidence.',
    features: ['Teeth Whitening', 'Porcelain Veneers', 'Smile Makeovers']
  },
  {
    icon: Shield,
    title: 'Preventive Care',
    description: 'Keep your smile healthy with regular checkups, cleanings, and preventive treatments for the whole family.',
    features: ['Regular Cleanings', 'Oral Exams', 'Fluoride Treatments']
  },
  {
    icon: Heart,
    title: 'Restorative Dentistry',
    description: 'Repair and restore your teeth with crowns, bridges, implants, and other advanced restorative solutions.',
    features: ['Dental Implants', 'Crowns & Bridges', 'Root Canal Therapy']
  },
  {
    icon: Users,
    title: 'Family Dentistry',
    description: 'Comprehensive dental care for every member of your family, from young children to seniors.',
    features: ['Pediatric Dentistry', 'Senior Care', 'Family Checkups']
  }
];

const additionalServices = [
  'Emergency Dental Care',
  'Periodontal Treatment',
  'Orthodontics',
  'Oral Surgery',
  'Sedation Dentistry',
  'Digital X-Rays'
];

export default function Services() {
  const [activeService, setActiveService] = useState(0);

  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-12 h-px bg-primary-500"></div>
            <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">Our Services</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-light text-gray-900 mb-6">
            Comprehensive care for every smile
          </h2>
          <p className="text-xl text-gray-600 font-light">
            From routine cleanings to advanced cosmetic procedures, we offer a full range of dental services using the latest technology and techniques. Your comfort and health are our top priorities.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-32">
          {services.map((service, index) => (
            <div
              key={index}
              onMouseEnter={() => setActiveService(index)}
              className="group relative bg-gray-50 hover:bg-primary-50 p-10 transition-all duration-500 cursor-default"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-white group-hover:bg-primary-500 transition-colors duration-500 flex items-center justify-center">
                  <service.icon className="w-7 h-7 text-primary-500 group-hover:text-white transition-colors duration-500" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-normal text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 font-light mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-secondary-500 flex-shrink-0" />
                        <span className="font-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary-500 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Feature Section with Image */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
            <Image
              src="/images/services-overview-feature-1770693832293.png"
              alt="Modern dental treatment room with advanced technology"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h3 className="text-4xl font-light text-gray-900 mb-6">
              Advanced technology, comfortable experience
            </h3>
            <p className="text-lg text-gray-600 font-light mb-8 leading-relaxed">
              We've invested in the latest dental technology to ensure your treatments are precise, efficient, and as comfortable as possible. Our state-of-the-art equipment means shorter appointment times and better results.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-50 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-1">Same-Day Appointments</h4>
                  <p className="text-gray-600 font-light">We understand dental emergencies can't wait. Get the care you need when you need it.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-50 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-1">Safety First</h4>
                  <p className="text-gray-600 font-light">Rigorous sterilization protocols and infection control measures to protect your health.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Services */}
        <div className="bg-gray-50 p-12 lg:p-16">
          <h3 className="text-3xl font-light text-gray-900 mb-8 text-center">
            Additional Services
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-gray-700 group cursor-default"
              >
                <CheckCircle className="w-5 h-5 text-accent-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-light">{service}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <p className="text-gray-600 font-light mb-8 text-lg">
            Not sure which service is right for you? We're here to help.
          </p>
          <a
            href="#contact"
            className="inline-block bg-primary-500 text-white px-10 py-4 font-light text-lg hover:bg-primary-600 transition-colors duration-300"
          >
            Schedule a Consultation
          </a>
        </div>

      </div>
    </section>
  );
}