import React from 'react'

export default function ShiftLanding() {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-400 text-white text-center py-24 px-6">
        <h1 className="text-5xl font-bold mb-4">Shift!</h1>
        <p className="max-w-2xl mx-auto text-lg">
          The on-demand staffing app connecting food & beverage businesses with
          qualified workers—fast, flexible, and reliable.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button className="bg-white text-teal-700 font-semibold px-5 py-3 rounded-xl shadow hover:bg-gray-50 transition">
            Get Early Access
          </button>
          <button className="border border-white px-5 py-3 rounded-xl font-semibold hover:bg-white hover:text-teal-700 transition">
            Watch Demo
          </button>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-10 text-left">
          <div>
            <div className="text-5xl mb-4">🏢</div>
            <h3 className="text-xl font-semibold mb-2">For Owners</h3>
            <p>
              Post open shifts in seconds, set pay rates, and invite top-rated
              workers before the shift goes public.
            </p>
          </div>
          <div>
            <div className="text-5xl mb-4">👨‍🍳</div>
            <h3 className="text-xl font-semibold mb-2">For Workers</h3>
            <p>
              Browse available gigs, view details, book instantly, and manage
              your schedule all in one place.
            </p>
          </div>
          <div>
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">For Everyone</h3>
            <p>
              Fast, transparent, and flexible — Shift! keeps the industry
              running smoothly with real-time staffing.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">
            Why Choose Shift!
          </h2>
          <div className="grid md:grid-cols-3 gap-10 text-left">
            <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold text-lg mb-2">Instant Matching</h3>
              <p>Connects open roles with qualified workers in real-time.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold text-lg mb-2">Verified Ratings</h3>
              <p>Ratings and reviews ensure accountability and trust.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold text-lg mb-2">Flexible Work</h3>
              <p>Empowers workers to choose when and where they want to work.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center py-20 px-6 bg-teal-600 text-white">
        <h2 className="text-3xl font-bold mb-4">Join the Shift! Movement</h2>
        <p className="max-w-2xl mx-auto mb-8">
          Whether you’re an owner filling a shift or a worker finding your next
          opportunity, Shift! brings flexibility and reliability together.
        </p>
        <button className="bg-white text-teal-700 font-semibold px-6 py-3 rounded-xl shadow hover:bg-gray-50 transition">
          Sign Up Now
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        © {new Date().getFullYear()} Shift! — Built for the Food & Beverage Industry
      </footer>
    </div>
  )
}
