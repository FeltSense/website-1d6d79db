'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Phone, ArrowRight } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-main-hero-1770693825000.png"
          alt="Modern dental clinic interior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/70 to-slate-900/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 sm:py-40">
        <div className="max-w-4xl">
          {/* Overline */}
          <div
            className={`inline-flex items-center gap-2 mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="h-px w-12 bg-primary-500" />
            <span className="text-primary-400 text-sm font-light tracking-wider uppercase">
              Houston's Premier 5-Star Dental Clinic
            </span>
          </div>

          {/* Main Headline */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-light text-white mb-8 leading-tight transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Experience exceptional dental care with{' '}
            <span className="font-semibold text-primary-400">
              advanced technology
            </span>{' '}
            and{' '}
            <span className="font-semibold text-secondary-400">
              compassionate service
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className={`text-xl sm:text-2xl text-slate-200 font-light mb-12 max-w-3xl leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Providing personalized, patient-focused care for your entire family.
            Where comfort meets expertise, and every visit is designed around you.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Link
              href="#pricing"
              className="group inline-flex items-center justify-center gap-3 px-8 py-5 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-all duration-300 hover:scale-105 hover:shadow-lg shadow-md"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now: (713) 722-0888</span>
            </Link>

            <Link
              href="#features"
              className="group inline-flex items-center justify-center gap-3 px-8 py-5 bg-white/10 backdrop-blur-sm text-white font-medium rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <span>Learn More</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div
            className={`flex flex-wrap items-center gap-8 mt-16 pt-12 border-t border-white/10 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-full bg-accent-500 border-2 border-slate-900"
                  />
                ))}
              </div>
              <span className="text-white/90 text-sm font-light ml-2">
                5-Star Rated
              </span>
            </div>

            <div className="h-8 w-px bg-white/10" />

            <div className="text-white/90 text-sm font-light">
              <span className="font-medium text-white">20+</span> Years Serving Houston
            </div>

            <div className="h-8 w-px bg-white/10" />

            <div className="text-white/90 text-sm font-light">
              <span className="font-medium text-white">Family-Focused</span> Care
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}