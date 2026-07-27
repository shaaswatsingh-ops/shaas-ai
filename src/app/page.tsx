'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const sublineRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      tl.from(headlineRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
      })
        .from(
          sublineRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          '-=0.4'
        )
        .from(
          ctaRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          '-=0.4'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef}>
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center justify-center py-20">
        <div className="container max-w-prose text-center">
          <h1
            ref={headlineRef}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
          >
            Technology should make people more capable.
          </h1>

          <p
            ref={sublineRef}
            className="text-lg md:text-xl text-gray-700 mb-12 leading-relaxed"
          >
            This is the public interface for how one person thinks—exploring systems, frameworks, and the relationship between humans and AI.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/thinking"
              className="px-8 py-4 bg-primary text-white font-medium hover:bg-gray-900 transition-colors"
            >
              Explore Thinking
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 border border-primary text-primary font-medium hover:bg-gray-50 transition-colors"
            >
              About
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Thinking */}
            <div className="group">
              <div className="mb-6 h-48 bg-white border border-secondary flex items-center justify-center group-hover:shadow-md transition-shadow">
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2">θ</div>
                  <p className="text-xs text-gray-500">Mental Models</p>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Thinking</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Frameworks, mental models, and systems for understanding how thinking works.
              </p>
              <Link href="/thinking" className="text-accent font-medium hover:text-accent/80">
                Explore →
              </Link>
            </div>

            {/* Work */}
            <div className="group">
              <div className="mb-6 h-48 bg-white border border-secondary flex items-center justify-center group-hover:shadow-md transition-shadow">
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2">∑</div>
                  <p className="text-xs text-gray-500">Case Studies</p>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Work</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Real projects applying thinking to problems. Results and reasoning made visible.
              </p>
              <Link href="/work" className="text-accent font-medium hover:text-accent/80">
                Explore →
              </Link>
            </div>

            {/* Writing */}
            <div className="group">
              <div className="mb-6 h-48 bg-white border border-secondary flex items-center justify-center group-hover:shadow-md transition-shadow">
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2">≈</div>
                  <p className="text-xs text-gray-500">Essays</p>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Writing</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Long-form thinking on AI, capability, and how technology changes us.
              </p>
              <Link href="/writing" className="text-accent font-medium hover:text-accent/80">
                Explore →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Thesis Statement */}
      <section className="section">
        <div className="container max-w-prose">
          <h2 className="text-3xl font-bold mb-8">The Thinking</h2>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              <strong>Not a portfolio.</strong> Not a landing page. A transparent window into systems thinking, decision-making, and how one person approaches problems.
            </p>

            <p>
              The goal is simple: make invisible thinking visible. Most of our work—the reasoning, the frameworks, the decisions—happens in private. This site inverts that. It shows the thinking alongside the results.
            </p>

            <h3 className="text-2xl font-bold mt-12 mb-4">The Five Product Goals</h3>

            <ol className="space-y-4 list-decimal list-inside">
              <li><strong>Communicate how thinking works</strong> — Not just outcomes, but reasoning.</li>
              <li><strong>Demonstrate through real work</strong> — Theory + practice together.</li>
              <li><strong>Make complex ideas understandable</strong> — Simplify without dumbing down.</li>
              <li><strong>Build trust through craftsmanship</strong> — Every detail matters.</li>
              <li><strong>Start meaningful conversations</strong> — The site is the beginning, not the end.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-primary text-white">
        <div className="container max-w-prose text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to explore?</h2>
          <p className="text-lg mb-8 text-white/90">
            Dive into frameworks, case studies, essays, and the systems thinking behind it all.
          </p>
          <Link
            href="/thinking"
            className="inline-block px-8 py-4 bg-white text-primary font-medium hover:bg-gray-100 transition-colors"
          >
            Start Exploring
          </Link>
        </div>
      </section>
    </div>
  )
}
