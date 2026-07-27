'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const frameworks = [
  {
    id: 1,
    title: 'Systems Thinking',
    description: 'How to think in systems. Feedback loops, leverage points, and emergent behavior.',
    topics: ['Systems', 'Complexity', 'Emergence'],
  },
  {
    id: 2,
    title: 'Decision Making',
    description: 'A framework for making decisions under uncertainty. Decisions as information discovery.',
    topics: ['Decisions', 'Information', 'Uncertainty'],
  },
  {
    id: 3,
    title: 'Capability Amplification',
    description: 'How tools make people more capable. The relationship between humans and technology.',
    topics: ['AI', 'Tools', 'Capability'],
  },
  {
    id: 4,
    title: 'Clarity as Competitive Advantage',
    description: 'Why clarity compounds. How transparent thinking builds trust and accelerates learning.',
    topics: ['Clarity', 'Communication', 'Trust'],
  },
  {
    id: 5,
    title: 'Iterative Reasoning',
    description: 'Thinking as a process, not an event. How iteration improves reasoning quality.',
    topics: ['Reasoning', 'Iteration', 'Improvement'],
  },
  {
    id: 6,
    title: 'Knowing vs. Understanding',
    description: 'The difference between knowing something and understanding it deeply.',
    topics: ['Knowledge', 'Understanding', 'Learning'],
  },
]

export default function ThinkingPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.from(cardRefs.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="py-20 border-b border-secondary">
        <div className="container">
          <h1 className="font-display text-5xl font-bold mb-6">Thinking</h1>
          <p className="text-lg text-gray-700 max-w-prose leading-relaxed">
            Mental models, frameworks, and systems for understanding how thinking works. These are the patterns that inform decision-making.
          </p>
        </div>
      </section>

      {/* Frameworks Grid */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {frameworks.map((framework, idx) => (
              <div
                key={framework.id}
                ref={(el) => {
                  if (el) cardRefs.current[idx] = el
                }}
                className="group p-6 border border-secondary hover:border-accent hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                  {framework.title}
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                  {framework.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {framework.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs px-3 py-1 bg-gray-50 text-gray-700 rounded border border-gray-200"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse */}
      <section className="section bg-gray-50">
        <div className="container max-w-prose">
          <h2 className="text-3xl font-bold mb-6">How to use this section</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Each framework is a standalone mental model you can apply to your own thinking. They're not meant to be prescriptive—they're lenses for understanding.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Read them in any order. Use them when they're relevant. Share them if they help others think differently.
          </p>
        </div>
      </section>

      {/* Navigation */}
      <section className="section border-t border-secondary">
        <div className="container flex justify-between items-center">
          <Link href="/" className="text-accent font-medium hover:text-accent/80">
            ← Back to home
          </Link>
          <Link href="/work" className="text-accent font-medium hover:text-accent/80">
            View work →
          </Link>
        </div>
      </section>
    </div>
  )
}
