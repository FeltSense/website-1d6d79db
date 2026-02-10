'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Award, Users, Clock, Heart } from 'lucide-react'

export default function About() {
  const [imageLoaded, setImageLoaded] = useState(false)

  const stats = [
    { icon: Award, value: '5-Star', label: 'Patient Rating' },
    { icon: Users, value: '10,000+', label: 'Happy Patients' },
    { icon: Clock, value: '25+ Years', label: 'Combined Experience' },
    { icon: Heart, value: '100%', label: 'Care Commitment' },
  ]

  const values = [
    {
      title: 'Advanced Technology',
      description: 'State-of-the-art equipment and techniques for precise, comfortable treatments that deliver exceptional results.',
    },
    {
      title: 'Personalized Care',
      description: 'Every patient is unique. We take time to understand your needs and create customized treatment plans just for you.',
    },
    {
      title: 'Family-Focused',
      description: 'From toddlers to grandparents, we provide comprehensive dental care for every member of your family in a welcoming environment.',
    },
  ]

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6">
            Your smile deserves the{' '}
            <span className="font-semibold text-primary-500">best care</span>
          </h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            At Blalock Dental Clinic PC, we believe exceptional dental care goes beyond treating teeth—it's about building lasting relationships and transforming lives through healthy, confident smiles.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Houston's Premier Dental Destination
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  For over two decades, our clinic has been a trusted cornerstone of Houston's healthcare community. We've built our reputation on a simple promise: to provide exceptional dental care that combines cutting-edge technology with genuine compassion.
                </p>
                <p>
                  Our team understands that visiting the dentist can be stressful. That's why we've created an environment where patients feel heard, respected, and completely at ease. From your first consultation to your follow-up care, we're committed to making every visit comfortable and positive.
                </p>
                <p>
                  We don't just treat dental issues—we partner with you to achieve optimal oral health. Our comprehensive approach focuses on prevention, education, and personalized treatment plans that fit your lifestyle and goals.
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div
                    key={index}
                    className="group hover:scale-105 transition-transform duration-300"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary-50 rounded-lg group-hover:bg-primary-100 transition-colors">
                        <Icon className="w-5 h-5 text-primary-500" />
                      </div>
                      <div>
                        <div className="text-2xl font-semibold text-gray-900">
                          {stat.value}
                        </div>
                        <div className="text-sm text-gray-600 font-light">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/appointment-cta-background-1770693840403.png"
                alt="Blalock Dental Clinic - Modern dental office with caring staff"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover transition-opacity duration-700 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
              />
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-secondary-100 animate-pulse" />
              )}
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent-100 rounded-2xl -z-10" />
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gray-50 rounded-3xl p-8 sm:p-12 lg:p-16">
          <h3 className="text-3xl font-semibold text-gray-900 mb-12 text-center">
            What Sets Us Apart
          </h3>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="inline-block p-4 bg-white rounded-2xl shadow-sm mb-6 group-hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed font-light">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Text */}
        <div className="text-center mt-20">
          <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
            Experience the difference that truly personalized dental care can make. We're here to help you and your family achieve healthy, beautiful smiles that last a lifetime.
          </p>
        </div>
      </div>
    </section>
  )
}