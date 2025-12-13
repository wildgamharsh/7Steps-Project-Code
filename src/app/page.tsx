'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ExploreButton } from "@/components/ui/ExploreButton"
import { Award, Heart, ShieldCheck, Sparkles, Scissors, Smile, Sun, Feather, Check } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { HeroSlider } from "@/components/home/HeroSlider"
import { ThreePillars } from "@/components/home/ThreePillars"
import { TrendingServices } from "@/components/home/TrendingServices"
import { Testimonials } from "@/components/home/Testimonials"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Three Pillars Section (Replaces Features) */}
      <ThreePillars />

      {/* 3. Existing Salon & Spa Section */}
      <section className="py-24 bg-[#fff5f9]" id="salon">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/assets/image/services/hair2.webp"
                alt="Salon & Spa"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="order-1 md:order-2">
              <span className="inline-block px-6 py-2 bg-[#d62c7d] text-white rounded-full text-sm font-bold mb-4">
                Beauty and Relaxation
              </span>
              <h2 className="text-4xl font-bold text-[#43334c] mb-6">Salon & Spa</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Step into our tranquil Salon & Spa, where dedicated experts offer a complete range of services designed to refresh, rejuvenate, and enhance your natural beauty.
              </p>

              <div className="space-y-6 mb-8">
                {[
                  { title: "Hair Care & Styling", desc: "Transform your look with expert hair services, from contemporary cuts and vibrant coloring to nourishing deep-conditioning treatments." },
                  { title: "Manicures & Pedicures", desc: "Indulge in luxurious hand and foot treatments, including classic care and trending Nail Art designs." },
                  { title: "Skincare Essentials", desc: "Reveal your skin's radiance with customized facial treatments, gentle Bleaches, and precise shaping services like Threading." },

                ].map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row gap-4">
                    <div className="mt-1 shrink-0 w-6 h-6 rounded-full bg-[#d62c7d] flex items-center justify-center text-white">
                      <Check size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#43334c] mb-1">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/services">
                <ExploreButton />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Existing Laser Clinic Section */}
      <section className="py-24 bg-[#fcf1f7]" id="laser">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-6 py-2 bg-[#d62c7d] text-white rounded-full text-sm font-bold mb-4">
                Advanced Technology
              </span>
              <h2 className="text-4xl font-bold text-[#43334c] mb-6">Laser Clinic</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Experience the future of skin care with our cutting-edge laser treatments. Our certified dermatologists use FDA-approved technology to deliver safe, effective, and permanent solutions.
              </p>

              <div className="space-y-6 mb-8">
                {[
                  { title: "Permanent Laser Hair Removal", desc: "Say goodbye to unwanted hair with our painless, FDA-approved laser technology for all skin types" },
                  { title: "Acne Treatment", desc: "Advanced laser therapy to reduce active acne, prevent breakouts, and minimize scarring" },
                  { title: "Pigmentation Correction", desc: "Target dark spots, melasma, and uneven skin tone with precision laser treatments" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row gap-4">
                    <div className="mt-1 shrink-0 w-6 h-6 rounded-full bg-[#d62c7d] flex items-center justify-center text-white">
                      <Check size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#43334c] mb-1">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/services">
                <ExploreButton />
              </Link>
            </div>

            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/assets/image/services/laser-2.jpg"
                alt="Laser Treatment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Existing Health & Nutrition Section */}
      <section className="py-24 bg-[#fff5f9]" id="nutrition">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/assets/image/services/fitness-2.webp"
                alt="Health & Nutrition"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="order-1 md:order-2">
              <span className="inline-block px-6 py-2 bg-[#d62c7d] text-white rounded-full text-sm font-bold mb-4">
                Wellness From Within
              </span>
              <h2 className="text-4xl font-bold text-[#43334c] mb-6">Health & Nutrition Club</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Achieve your wellness goals with personalized nutrition plans and expert guidance. Our certified nutritionists create customized programs to help you look and feel your best.
              </p>

              <div className="space-y-6 mb-8">
                {[
                  { title: "Weight Loss Programs", desc: "Science-backed strategies with personalized meal plans and ongoing support for sustainable results" },
                  { title: "Weight Gain Solutions", desc: "Healthy muscle building and weight gain programs tailored to your body's needs" },
                  { title: "Weight Management", desc: "Long-term lifestyle coaching to maintain your ideal weight and optimal health" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 shrink-0 w-6 h-6 rounded-full bg-[#d62c7d] flex items-center justify-center text-white">
                      <Check size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#43334c] mb-1">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/services">
                <Button className="rounded-full px-8 py-6 bg-white text-[#d62c7d] hover:bg-transparent hover:border-[#d62c7d] border-2 border-transparent transition-all shadow-lg hover:-translate-y-1 hover:text-[#d62c7d]">
                  Explore
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Trending Services Section */}
      <TrendingServices />

      {/* 7. Testimonials Section */}
      <Testimonials />

      {/* 8. FAQ Section */}
      <section className="py-24 bg-white" id="faq">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-2 bg-[#d62c7d] text-white rounded-full text-sm font-bold mb-4">
              Got Questions?
            </span>
            <h2 className="text-4xl font-bold text-[#43334c] mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">Find answers to common questions about our services</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { q: "How many sessions are required for permanent laser hair removal?", a: "Typically, 6-8 sessions are recommended for optimal results, spaced 4-6 weeks apart. The exact number varies based on hair type, color, and the treatment area. Our specialists will create a personalized plan during your consultation." },
                { q: "Is laser hair removal safe for all skin types?", a: "Yes! We use FDA-approved laser technology that is safe and effective for all skin types and tones. Our certified technicians adjust settings based on your unique skin characteristics to ensure safe, comfortable treatments." },
                { q: "How long does it take to see results from acne laser treatment?", a: "Most clients notice improvement after 2-3 sessions. Significant reduction in active acne and scarring typically occurs within 4-6 weeks. We recommend a series of treatments for best results, followed by maintenance sessions." },
                { q: "Do you offer personalized diet plans for weight management?", a: "Absolutely! Our certified nutritionists create customized meal plans based on your goals, lifestyle, dietary preferences, and any medical conditions. Plans include detailed recipes, portion guidance, and regular follow-ups to track progress." },
                { q: "What should I expect during my first salon visit?", a: "Your first visit includes a detailed consultation where we discuss your beauty goals, assess your hair/skin condition, and recommend suitable treatments. We'll explain the process, products used, and aftercare instructions before beginning any service." },
                { q: "How do I book an appointment?", a: "You can book appointments by calling us directly, visiting our salon, or using the contact form on our website. We recommend booking in advance, especially for specialized treatments like laser therapy or bridal makeup." },
                { q: "What is your cancellation policy?", a: "We request at least 24 hours notice for cancellations or rescheduling. This allows us to offer the time slot to other clients. Late cancellations may be subject to a fee. We understand emergencies happen and handle each situation individually." }
              ].map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-[#fcf1f7] border-2 border-[#fff5f9] rounded-xl overflow-hidden data-[state=open]:border-[#d62c7d] transition-colors">
                  <AccordionTrigger className="text-lg font-semibold text-[#43334c] px-6 py-4 hover:bg-[#d62c7d] hover:text-white data-[state=open]:bg-[#d62c7d] data-[state=open]:text-white hover:no-underline transition-all">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed px-6 pb-6 pt-4 bg-white">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  )
}
