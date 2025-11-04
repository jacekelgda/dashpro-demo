'use client'

import { useState } from 'react'
import Script from 'next/script'

declare global {
  interface Window {
    gtag?: (...args: any[]) => void
  }
}

export default function HomePage() {
  const [loading, setLoading] = useState<string | null>(null)

  const handleCheckout = async (priceId: string, productName: string, amount: number) => {
    setLoading(priceId)

    // Track conversion event in GA4
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'begin_checkout', {
        currency: 'USD',
        value: amount,
        items: [
          {
            item_name: productName,
            price: amount,
            quantity: 1,
          },
        ],
      })
    }

    try {
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId,
          productName,
          amount,
        }),
      })

      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('No checkout URL returned')
      }
    } catch (error) {
      console.error('Error creating checkout:', error)
      alert('Failed to start checkout. Please try again.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <>
      {/* Google Analytics 4 */}
      {process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID && (
        <>
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}`}
          />
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </>
      )}

      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Demo Store</h1>
              <nav className="space-x-4">
                <a href="#products" className="text-gray-600 hover:text-gray-900">
                  Products
                </a>
                <a href="#about" className="text-gray-600 hover:text-gray-900">
                  About
                </a>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Welcome to Demo Store
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              This is a demo website for testing DashPro integrations. Make purchases
              to generate Stripe data and track user behavior with Google Analytics.
            </p>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
                if (typeof window !== 'undefined' && window.gtag) {
                  window.gtag('event', 'scroll_to_products')
                }
              }}
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              View Products
            </a>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Choose Your Plan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Pro Plan */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Pro Plan</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900">$29</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-2 mb-6 text-gray-600">
                <li>✓ 10,000 API requests</li>
                <li>✓ Priority support</li>
                <li>✓ Advanced analytics</li>
                <li>✓ Custom integrations</li>
              </ul>
              <button
                onClick={() => handleCheckout('pro_monthly', 'Pro Plan', 29)}
                disabled={loading === 'pro_monthly'}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
              >
                {loading === 'pro_monthly' ? 'Loading...' : 'Subscribe Now'}
              </button>
            </div>

            {/* Business Plan */}
            <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-blue-500">
              <div className="bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full inline-block mb-2">
                POPULAR
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Business Plan</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900">$99</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-2 mb-6 text-gray-600">
                <li>✓ Unlimited API requests</li>
                <li>✓ 24/7 Priority support</li>
                <li>✓ Advanced analytics</li>
                <li>✓ Custom integrations</li>
                <li>✓ Dedicated account manager</li>
              </ul>
              <button
                onClick={() => handleCheckout('business_monthly', 'Business Plan', 99)}
                disabled={loading === 'business_monthly'}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
              >
                {loading === 'business_monthly' ? 'Loading...' : 'Subscribe Now'}
              </button>
            </div>
          </div>

          {/* One-time Purchase */}
          <div className="mt-12 max-w-md mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">One-time Purchase</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900">$49</span>
                <span className="text-gray-600"> one-time</span>
              </div>
              <p className="text-gray-600 mb-6">
                Get lifetime access to our premium features with a one-time payment.
              </p>
              <button
                onClick={() => handleCheckout('onetime', 'One-time Purchase', 49)}
                disabled={loading === 'onetime'}
                className="w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
              >
                {loading === 'onetime' ? 'Loading...' : 'Buy Now'}
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About This Demo</h2>
            <p className="text-lg text-gray-600 mb-4">
              This is a demo website created to test DashPro integrations. Every action you take
              here is tracked and can be viewed in your DashPro dashboard.
            </p>
            <p className="text-lg text-gray-600 mb-4">
              <strong>Stripe Integration:</strong> All payments are processed through Stripe test
              mode. Use test card numbers (4242 4242 4242 4242) to complete purchases.
            </p>
            <p className="text-lg text-gray-600">
              <strong>Google Analytics:</strong> Page views, button clicks, and conversions are
              tracked in Google Analytics 4 for analysis in DashPro.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-400">
              Demo Store - Built for DashPro Testing | All transactions are test mode
            </p>
          </div>
        </footer>
      </main>
    </>
  )
}

