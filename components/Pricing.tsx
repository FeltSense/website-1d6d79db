'use client'

import { useState } from 'react'
import { Check, Shield, Clock } from 'lucide-react'

export default function Pricing() {
  const [isLoading, setIsLoading] = useState(false)

  const handlePreOrder = async () => {
    setIsLoading(true)
    try {
      const priceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_ID
      if (!priceId) {
        alert('Stripe not configured. Please contact support.')
        setIsLoading(false)
        return
      }

      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId })
      })

      const { url, error } = await response.json()
      
      if (error) {
        alert('Payment system error. Please try again.')
        console.error(error)
        setIsLoading(false)
        return
      }

      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Unable to process. Please try again.')
      setIsLoading(false)
    }
  }

  const benefits = [
    'Priority scheduling for all appointments',
    'Complimentary initial consultation ($150 value)',
    'Exclusive access to new treatment options',
    'Family member discount privileges',
    'Lifetime founding member status'
  ]

  return (
    <section id="pricing" className="py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent-100 text-accent-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Clock className="w-4 h-4" />
            Limited Founding Member Spots
          </div>
          <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6">
            Reserve Your <span className="font-semibold text-primary-500">Spot Today</span>
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Join our exclusive founding members and secure priority access to Houston's premier dental care experience
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 px-8 py-8 text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                Founding Member Access
              </div>
              <div className="text-white mb-2">
                <span className="text-5xl sm:text-6xl font-light">$29</span>
              </div>
              <p className="text-primary-100 text-sm font-light">One-time reservation fee</p>
            </div>

            <div className="px-8 py-10">
              <div className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary-100 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-secondary-600" strokeWidth={3} />
                    </div>
                    <span className="text-gray-700 font-light leading-relaxed">{benefit}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={handlePreOrder}
                disabled={isLoading}
                className="block w-full py-4 px-6 bg-primary-500 hover:bg-primary-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-full text-center transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
              >
                {isLoading ? 'Processing...' : 'Reserve Your Spot Now'}
              </button>

              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
                <Shield className="w-4 h-4" />
                <span className="font-light">Secure payment powered by Stripe</span>
              </div>

              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600 font-light">
                  <span className="font-medium text-accent-600">127 families</span> have already reserved their spot
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 font-light max-w-md mx-auto">
              Your reservation secures founding member benefits and will be applied to your first visit. 
              <span className="text-gray-700 font-normal"> Risk-free 30-day satisfaction guarantee.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}