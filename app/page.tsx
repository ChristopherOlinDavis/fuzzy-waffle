"use client";

import Link from "next/link";
import ButtonSignin from "@/components/ButtonSignin";
import config from "@/config";

export default function LandingPage() {
  return (
    <>
      <header className="p-4 flex justify-between items-center max-w-7xl mx-auto">
        <h1 className="font-bold text-2xl">{config.appName}</h1>
        <ButtonSignin text="Login" />
      </header>

      <main>
        {/* Hero Section */}
        <section className="text-center py-20 px-4">
          <h1 className="text-5xl font-extrabold mb-6">
            Build your SaaS <span className="text-primary">faster</span>
          </h1>
          <p className="text-xl text-base-content/80 mb-8 max-w-2xl mx-auto">
            {config.appDescription}
          </p>
          <Link href="/api/auth/signin" className="btn btn-primary btn-lg">
            Get Started
          </Link>
        </section>

        {/* Pricing Section */}
        <section className="py-20 bg-base-200" id="pricing">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Pricing</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {config.stripe.plans.map((plan) => (
                <div key={plan.priceId} className={`card bg-base-100 shadow-xl ${plan.isFeatured ? 'border-2 border-primary' : ''}`}>
                  <div className="card-body">
                    <h3 className="card-title text-2xl">{plan.name}</h3>
                    <p className="opacity-80">{plan.description}</p>
                    <div className="my-4">
                      <span className="text-4xl font-bold">${plan.price}</span>
                      {plan.priceAnchor && (
                        <span className="text-lg opacity-50 line-through ml-2">${plan.priceAnchor}</span>
                      )}
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex gap-2 items-center">
                          <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                          {feature.name}
                        </li>
                      ))}
                    </ul>
                    <div className="card-actions justify-center mt-auto">
                      <Link href={config.auth.loginUrl} className={`btn btn-block ${plan.isFeatured ? 'btn-primary' : 'btn-outline'}`}>
                        Choose {plan.name}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">FAQ</h2>
          <div className="collapse collapse-plus bg-base-200 mb-4">
            <input type="radio" name="my-accordion-3" defaultChecked />
            <div className="collapse-title text-xl font-medium">
              Is this a template?
            </div>
            <div className="collapse-content">
              <p>Yes, this is a generic business template to help you move fast.</p>
            </div>
          </div>
          <div className="collapse collapse-plus bg-base-200 mb-4">
            <input type="radio" name="my-accordion-3" />
            <div className="collapse-title text-xl font-medium">
              Can I customize it?
            </div>
            <div className="collapse-content">
              <p>Absolutely, everything is configurable in config.ts and configured with TailwindCSS/DaisyUI.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded">
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a className="link link-hover">About us</a>
            <a className="link link-hover">Contact</a>
            <a className="link link-hover">Jobs</a>
            <a className="link link-hover">Press kit</a>
          </div>
        </nav>
        <aside>
          <p>Copyright © {new Date().getFullYear()} - All right reserved by {config.appName}</p>
        </aside>
      </footer>
    </>
  );
}
