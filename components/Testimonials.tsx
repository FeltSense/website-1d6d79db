'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'
import { useState } from 'react'

export default function Testimonials() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const testimonials = [
    {
      quote: "Dr. Blalock and his team completely changed my perspective on dental visits. Their gentle approach and state-of-the-art technology made my procedure completely painless. I actually look forward to my appointments now!",
      name: "Sarah Mitchell",
      role: "Patient since 2019",
      image: "/images/testimonial-patient-reviews-0-1770693817642.jpg",
      rating: 5
    },
    {
      quote: "As someone who's always been anxious about dental work, I can't recommend this clinic enough. The staff takes time to explain everything and makes sure you're comfortable. My whole family comes here now.",
      name: "Michael Chen",
      role: "Patient since 2020",
      image: "/images/testimonial-patient-reviews-0-1770693818343.jpg",
      rating: 5
    },
    {
      quote: "The level of care and attention to detail is exceptional. From the moment you walk in, you feel valued and cared for. Best dental experience I've ever had, and the results speak for themselves.",
      name: "Jennifer Rodriguez",
      role: "Patient since 2018",
      image: "/images/testimonial-patient-reviews-0-1770693819273.jpg",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-6">
            What Our Patients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
            Don't just take our word for it. Hear from the families who trust us with their smiles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="bg-gray-50 rounded-2xl p-8 transition-all duration-300 hover:shadow-lg"
              style={{
                transform: hoveredCard === index ? 'translateY(-4px)' : 'translateY(0)',
              }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent-500 text-accent-500"
                  />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-8 font-light">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600 font-light">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-600 font-light mb-6">
            Join hundreds of satisfied patients who trust us with their dental care
          </p>
          <div className="inline-flex items-center gap-2 text-primary-500 font-medium">
            <Star className="w-5 h-5 fill-primary-500" />
            <span className="text-2xl font-semibold">5.0</span>
            <span className="text-gray-600 font-light">average rating from 200+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  )
}