'use client'

import { Star, Stethoscope, Clock, Heart, Shield, Users, Zap, CreditCard } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
  const features = [
    {
      icon: Star,
      title: '5.0 Star Google Rating',
      description: 'Trusted by the Houston community with exceptional patient reviews and consistent five-star ratings.',
      highlighted: true
    },
    {
      icon: Stethoscope,
      title: 'Comprehensive Dental Services',
      description: 'Everything your family needs under one roof—from routine cleanings to advanced cosmetic and restorative procedures.',
      image: '/images/services-overview-feature-1770693824703.png'
    },
    {
      icon: Zap,
      title: 'State-of-the-Art Technology',
      description: 'Modern equipment and the latest techniques ensure comfortable, efficient, and precise dental care.',
      image: '/images/services-overview-feature-1770693825373.png'
    },
    {
      icon: Heart,
      title: 'Experienced, Caring Professionals',
      description: 'Our dental team combines clinical expertise with genuine compassion to make every visit comfortable and stress-free.'
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Convenient Houston location with appointment times that work with your busy family schedule. Emergency care available when you need it most.'
    },
    {
      icon: Users,
      title: 'Family-Friendly Environment',
      description: 'Welcoming patients of all ages, from children to seniors, with personalized care tailored to each family member.'
    },
    {
      icon: Shield,
      title: 'Emergency Care Available',
      description: 'When dental emergencies happen, we\'re here to help with prompt, professional care to relieve pain and restore your smile.'
    },
    {
      icon: CreditCard,
      title: 'Insurance & Financing',
      description: 'Accepting most insurance plans with flexible payment options to make quality dental care accessible to everyone.'
    }
  ]

  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Why Choose Blalock Dental Clinic PC
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Experience dental care that puts your comfort and health first. 
            Our commitment to excellence shows in everything we do.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`group relative transition-all duration-300 hover:-translate-y-1 ${
                  feature.highlighted ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className={`h-full p-8 bg-gray-50 rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-md ${
                  feature.highlighted ? 'border-2 border-primary-500/20' : ''
                }`}>
                  {feature.image && (
                    <div className="relative w-full h-48 mb-6 rounded-xl overflow-hidden bg-gray-100">
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                    </div>
                  )}
                  
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 mb-4 transition-colors duration-300 group-hover:bg-primary-500 ${
                    feature.image ? 'mt-0' : ''
                  }`}>
                    <Icon className="w-6 h-6 text-primary-500 transition-colors duration-300 group-hover:text-white" />
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 font-light leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-600 font-light mb-8">
            Ready to experience the difference exceptional dental care makes?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-primary-500 text-white rounded-xl font-medium transition-all duration-300 hover:bg-primary-600 hover:shadow-lg hover:scale-105"
          >
            Schedule Your Appointment
          </a>
        </div>
      </div>
    </section>
  )
}
