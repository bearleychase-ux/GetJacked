import React, { useState } from "react";

// Muscle & Trim - Single-file React app (export default App)
// Built to be deployed to Vercel / Netlify / GitHub Pages.
// Tailwind CSS utility classes are used. Replace environment variables and placeholders.

// WHAT'S INCLUDED (in-code):
// - Landing / hero section
// - Services (nutrition, workouts, coaching)
// - Pricing plans with Stripe Checkout integration (client-side placeholder)
// - Simple sign-up form (collects name/email + plan) that calls a serverless endpoint
// - Testimonials and FAQ
// - Lightweight client 'dashboard' mockup after sign-up (no user auth implemented)
// - Deployment & Stripe notes at the bottom (search for "SETUP NOTES")

// IMPORTANT: This is a front-end template. To accept payments you MUST create a
// small serverless function (example provided in the notes) that creates a Stripe Checkout Session
// and returns the session ID. Replace STRIPE_PRICE_ID and /api/create-checkout-session route.

// For quick demo (no real payments), the Checkout button falls back to a fake flow.

export default function App() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [plan, setPlan] = useState("starter");
  const [signedUp, setSignedUp] = useState(false);
  const [leadNote, setLeadNote] = useState("");

  // Example pricing map
  const PRICING = {
    starter: { title: "Starter", price: 29, interval: "month", id: "price_0STARTER" },
    pro: { title: "Pro", price: 79, interval: "month", id: "price_0PRO" },
    premium: { title: "Premium", price: 199, interval: "month", id: "price_0PREMIUM" },
  };

  // Basic validation
  function validateLead() {
    if (!name.trim() || !email.trim()) return false;
    // simple email regex
    if (!/^\S+@\S+\.\S+$/.test(email)) return false;
    return true;
  }

  // Submit leads to a server endpoint (for demos you can save to a Google Sheet via Apps Script
  // or to a serverless function that emails you)
  async function handleSignup(e) {
    e.preventDefault();
    if (!validateLead()) {
      setLeadNote("Please enter a valid name and email.");
      return;
    }

    setLeadNote("Sending sign-up... (demo)");

    try {
      // Replace /api/leads with your server endpoint that stores the lead and creates a Stripe session
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, plan }),
      });

      if (res.ok) {
        const data = await res.json();
        // In a real setup you'd redirect to Stripe checkout using data.sessionId
        // For example (client-side): stripe.redirectToCheckout({ sessionId: data.sessionId })
        setLeadNote("Signup recorded. Redirecting to payment... (demo)");
        // Demo: simulate success
        setTimeout(() => {
          setSignedUp(true);
          setLeadNote("");
        }, 900);
      } else {
        const text = await res.text();
        console.error(text);
        setLeadNote("Server error creating checkout session (see console)");
      }
    } catch (err) {
      console.error(err);
      // If you don't have a server, switch to a fake success flow so the site stays functional.
      setLeadNote("Demo mode — local signup saved (no real payment).");
      setTimeout(() => {
        setSignedUp(true);
        setLeadNote("");
      }, 800);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="max-w-6xl mx-auto p-6 flex justify-between items-center">
        <div className="text-2xl font-extrabold">Muscle & Trim</div>
        <nav className="space-x-4 hidden md:block">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#pricing" className="hover:underline">Pricing</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">Build muscle. Lose fat. Keep it for life.</h1>
            <p className="mt-4 text-lg text-gray-700">Personalized workout plans, nutrition coaching, and progress tracking for busy people who want real results — not gimmicks.</p>

            <div className="mt-6 flex gap-3">
              <a href="#pricing" className="px-5 py-3 rounded-lg bg-blue-600 text-white font-semibold">Get started</a>
              <a href="#services" className="px-5 py-3 rounded-lg border">See services</a>
            </div>

            <div className="mt-6 bg-white p-4 rounded-lg shadow-sm">
              <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium">Name</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" placeholder="Jane Doe" />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium">Email</label>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" placeholder="you@domain.com" />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium">Plan</label>
                  <select value={plan} onChange={(e) => setPlan(e.target.value)} className="mt-1 w-full border rounded px-3 py-2">
                    <option value="starter">Starter — ${PRICING.starter.price}/{PRICING.starter.interval}</option>
                    <option value="pro">Pro — ${PRICING.pro.price}/{PRICING.pro.interval}</option>
                    <option value="premium">Premium — ${PRICING.premium.price}/{PRICING.premium.interval}</option>
                  </select>
                </div>

                <div className="md:col-span-3 mt-3">
                  <button type="submit" className="px-5 py-3 bg-green-600 text-white rounded-lg font-semibold">Sign up & pay</button>
                  <div className="mt-2 text-sm text-gray-600">{leadNote}</div>
                </div>
              </form>
            </div>

          </div>

          <div className="order-first md:order-last">
            <div className="bg-gradient-to-tr from-blue-50 to-green-50 rounded-lg p-6 shadow-inner">
              <img src="https://images.unsplash.com/photo-1558611848-73f7eb4001d7?auto=format&fit=crop&w=900&q=60" alt="fit person" className="w-full rounded-lg shadow" />
            </div>
          </div>
        </section>

        <section id="services" className="mt-12">
          <h2 className="text-2xl font-bold">What I offer</h2>
          <p className="text-gray-700 mt-2">Plans tailored to your experience level, schedule, and food preferences.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <ServiceCard title="Personalized workout plans" body="Strength-focused routines built around your equipment and time. Progressions and deload weeks included." />
            <ServiceCard title="Nutrition coaching" body="Macro-based meal plans, simple recipes, and flexible dieting to make results sustainable." />
            <ServiceCard title="Weekly check-ins" body="Accountability, tweak your plan, and overcome roadblocks. Real coaching — not set-and-forget." />
          </div>
        </section>

        <section id="pricing" className="mt-12">
          <h2 className="text-2xl font-bold">Pricing</h2>
          <p className="mt-2 text-gray-700">Transparent monthly plans — no hidden fees. Cancel anytime.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {Object.entries(PRICING).map(([key, p]) => (
              <div key={key} className="bg-white rounded-lg shadow p-6 flex flex-col">
                <div className="text-lg font-semibold">{p.title}</div>
                <div className="mt-4 text-3xl font-bold">${p.price}<span className="text-base font-medium">/{p.interval}</span></div>
                <ul className="mt-4 space-y-2 text-gray-700 flex-1">
                  <li>Custom workout plan</li>
                  <li>Nutrition blueprint</li>
                  <li>Weekly check-ins (Pro+)</li>
                </ul>
                <div className="mt-4">
                  <button onClick={() => setPlan(key)} className="w-full px-4 py-2 rounded-lg border">Choose {p.title}</button>
                  <StripeCheckoutButton priceId={p.id} planKey={key} price={p.price} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="mt-12">
          <h2 className="text-2xl font-bold">Success Stories</h2>
          <div className="mt-4 grid md:grid-cols-3 gap-6">
            <Testimonial quote="I gained 12 lbs of muscle while dropping my body fat — the program is simple and effective." author="Alex" />
            <Testimonial quote="Coach helped me ditch restrictive diets. I lost weight and feel stronger." author="Maya" />
            <Testimonial quote="Plans fit into my busy week. Tracking progress is easy and motivating." author="Sam" />
          </div>
        </section>

        <section id="contact" className="mt-12 mb-12">
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="mt-2 text-gray-700">Prefer to ask a question first? Send a message and I’ll respond within 24 hours.</p>

          <ContactForm />
        </section>

        <footer className="border-t py-6 text-center text-gray-600">© {new Date().getFullYear()} Muscle & Trim — Built with care</footer>
      </main>

      {/* Signed-up modal / dashboard mock */}
      {signedUp && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-6">
          <div className="bg-white rounded-lg max-w-xl w-full p-6">
            <h3 className="text-xl font-bold">Welcome aboard, {name}!</h3>
            <p className="mt-2 text-gray-700">Your plan: <strong>{PRICING[plan].title}</strong>. Check your email for onboarding steps.</p>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded">
                <h4 className="font-semibold">First week overview</h4>
                <ol className="mt-2 list-decimal ml-5 text-gray-700">
                  <li>Baseline strength test</li>
                  <li>Meal plan template</li>
                  <li>Three training sessions</li>
                </ol>
              </div>
              <div className="p-4 border rounded">
                <h4 className="font-semibold">Next steps</h4>
                <ul className="mt-2 ml-5 list-disc text-gray-700">
                  <li>Fill out the intake form in your email</li>
                  <li>Upload a current photo (optional)</li>
                  <li>Schedule first check-in</li>
                </ul>
              </div>
            </div>

            <div className="mt-4 text-right">
              <button onClick={() => setSignedUp(false)} className="px-4 py-2 rounded bg-blue-600 text-white">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Small reusable components
function ServiceCard({ title, body }) {
  return (
    <div className="bg-white rounded-lg p-6 shadow">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-gray-700">{body}</p>
    </div>
  );
}

function Testimonial({ quote, author }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <blockquote className="italic">“{quote}”</blockquote>
      <div className="mt-3 text-sm font-semibold">— {author}</div>
    </div>
  );
}

function ContactForm() {
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  async function handleSend(e) {
    e.preventDefault();
    if (!msg.trim()) return;
    try {
      // Replace with your contact endpoint
      await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: msg }) });
      setSent(true);
      setMsg("");
    } catch (err) {
      console.error(err);
      setSent(true);
      setMsg("");
    }
  }
  return (
    <form onSubmit={handleSend} className="mt-4 max-w-2xl mx-auto">
      <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} className="w-full border rounded p-3" placeholder="How can I help?"></textarea>
      <div className="mt-3 flex justify-end">
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Send message</button>
      </div>
      {sent && <div className="mt-2 text-sm text-green-600">Message sent. I’ll be in touch.</div>}
    </form>
  );
}

// StripeCheckoutButton: front-end example. Replace priceId with your actual Stripe Price ID.
function StripeCheckoutButton({ priceId, planKey, price }) {
  async function handleCheckout() {
    try {
      // Ask your server to create a checkout session and return the session id
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId, planKey }),
      });
      if (!res.ok) throw new Error("Checkout session creation failed");
      const { sessionId, checkoutUrl } = await res.json();
      // If your server returns a Stripe Checkout URL, redirect there
      if (checkoutUrl) return (window.location.href = checkoutUrl);

      // If it returns a sessionId (and you loaded Stripe.js on the page), you could do:
      // const stripe = Stripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
      // await stripe.redirectToCheckout({ sessionId })

      // Fallback: show a friendly message
      alert("Redirecting to checkout... (demo)");
    } catch (err) {
      console.error(err);
      alert("Demo checkout not set up. See the setup notes in the project.");
    }
  }

  return (
    <button onClick={handleCheckout} className="mt-3 w-full px-4 py-2 rounded bg-gradient-to-r from-blue-600 to-green-500 text-white font-semibold">Pay ${price}/mo</button>
  );
}

/*

========================
SETUP NOTES (copy these to README when you deploy)
========================

1) Tooling & CSS
- This file uses Tailwind CSS classes. For a quick deployment use Create React App or Next.js + Tailwind.
- Vercel and Netlify offer free hosting for frontend + serverless functions.

2) Stripe Checkout (recommended)
- Create a Stripe account and a recurring Price (or one-time) in the Dashboard.
- Put the Price ID (starts with 'price_') into the PRICING map above or into your server environment.
- Create a serverless endpoint /api/create-checkout-session that calls Stripe's server-side SDK to create a Checkout Session.

Example Node (serverless) - /api/create-checkout-session (Vercel / Netlify functions):

// serverless handler (Node.js)
// const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)

// module.exports = async (req, res) => {
//   const { priceId } = req.body
//   const session = await stripe.checkout.sessions.create({
//     mode: 'subscription', // or 'payment' for one-time
//     payment_method_types: ['card'],
//     line_items: [{ price: priceId, quantity: 1 }],
//     success_url: process.env.SUCCESS_URL || 'https://yourdomain.com/success',
//     cancel_url: process.env.CANCEL_URL || 'https://yourdomain.com/cancel',
//   })
//   res.json({ sessionId: session.id, checkoutUrl: session.url })
// }

3) Webhooks
- To automatically unlock coaching resources after payment, configure a webhook endpoint that listens for 'checkout.session.completed' or 'invoice.payment_succeeded'.
- Verify signatures using Stripe's signing secret.

4) Free options to accept payments without backend (limited):
- Stripe Payment Links: create a Payment Link in Stripe Dashboard and paste its URL into the pricing button (quickest, no code).
- PayPal 'Buy Now' buttons (creates hosted PayPal checkout links).

5) Deploy steps (simple):
- Create a git repo and push this file as src/App.jsx (or pages/index.js for Next.js)
- Add Tailwind (follow official Tailwind + CRA or Tailwind + Next.js guide)
- Add serverless functions for /api/create-checkout-session and /api/contact
- Connect repo to Vercel/Netlify and add environment variables (STRIPE_SECRET_KEY, NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY, SUCCESS_URL)

6) Free assets & images
- Use Unsplash images (as used in this template) for hero images.

7) Privacy & legal
- Add a Privacy Policy and Terms of Service if you collect payments and personal data. Use a simple generated privacy policy and host it at /privacy.

8) Custom domain
- You can use a free domain from provider promotions or use the provided .vercel.app / .netlify.app domain for free.

========================

If you'd like, I can:
- Convert this into a Next.js + Tailwind repo structure (including example serverless function code for Stripe)
- Generate the serverless function code (Node) and a README with exact deploy steps
- Create a PayPal Payment Link snippet instead of Stripe

But I included a complete single-file front-end so you can preview and iterate quickly.

*/
