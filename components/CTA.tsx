'use client'

import Link from 'next/link'

export default function CTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background with subtle gradient */}
      <div className="absolute inset-0 bg-primary-500">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-primary-500 to-primary-600 opacity-90" />
      </div>
      
      {/* Content */}
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 tracking-tight">
          Ready to Transform Your Smile?
        </h2>
        
        <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Schedule your appointment today and experience the difference personalized dental care makes. 
          Our team is ready to welcome you and your family.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="tel:+17137220888"
            className="inline-flex items-center justify-center px-10 py-5 bg-white text-primary-500 text-lg font-medium rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
          >
            Call Now: (713) 722-0888
          </Link>
          
          <Link
            href="#pricing"
            className="inline-flex items-center justify-center px-10 py-5 bg-transparent border-2 border-white text-white text-lg font-light rounded-lg hover:bg-white hover:text-primary-500 transition-all duration-300 w-full sm:w-auto"
          >
            View Our Services
          </Link>
        </div>
        
        <p className="mt-8 text-sm text-white/80 font-light">
          Accepting new patients • Same-day appointments available • Most insurance plans accepted
        </p>
      </div>
    </section>
  )
}