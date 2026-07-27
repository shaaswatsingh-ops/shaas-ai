'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const projects = [
  {
    id: 1,
    title: 'AI-Assisted Decision Framework',
    problem: 'Teams struggling to make decisions with incomplete information.',
    solution: 'Built a decision framework that uses AI to surface missing information and test assumptions.',
    outcome: '40% faster decision cycles, higher confidence in outcomes.',
    category: 'Systems Design',
  },
  {
    id: 2,
    title: 'Clarity as Process',
    problem: 'Complex technical concepts were misunderstood by stakeholders.',
    solution: 'Developed iterative clarification process. Focused on making thinking visible, not just results.',
    outcome: 'Stakeholder alignment increased from 60% to 95%. Reduced rework by 35%.',
    category: 'Communication',
  },
  {
    id: 3,
    title: 'Capability Amplification',
    problem: 'Tools were slowing people down, not speeding them up.',
    solution: 'Redesigned workflow to put tool handling at the edge, not the center. Focus on human judgment.',
    outcome: 'Throughput increased 3x. Job satisfaction improved significantly.',
    category: 'Product Design',
  },
  {
    id: 4,
    title: 'Knowledge System Architecture',
    problem: 'Information scattered across systems. No coherent way to navigate organizational knowledge.',
    solution: 'Built interconnected knowledge system. Made relationships between concepts explicit.',
    outcome: 'Knowledge reuse increased 5x. Onboarding time cut in half.',
    category: 'Information Architecture',
  },
  {
    id: 5,
    title: 'Thinking as Infrastructure',
    problem: 'Every team reinventing decision-making processes.',
    solution: 'Codified organizational thinking into reusable frameworks and templates.',
    outcome: 'Consistency across teams. Thinking quality improved measurably.',
    category: 'Organization Design',
  },
  {
    id: 6,
    title: 'AI + Human Collaboration',
    problem: 'AI tools replacing human judgment instead of amplifying it.',
    solution: 'Built interaction pattern where AI surfaces options, humans decide. Made the boundary clear.',
    outcome: 'Teams trusted AI systems. Better decisions than either alone.',
    category: 'AI Design',
  },
]

export default function WorkPage() {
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
          <h1 className="font-display text-5xl font-bold mb-6">Work</h1>
          <p className="text-lg text-gray-700 max-w-prose leading-relaxed">
            Real projects applying thinking to problems. Not just results—the reasoning is visible too.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section">
        <div className="container">
          <div className="space-y-8">
            {projects.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => {
                  if (el) cardRefs.current[idx] = el
                }}
                className="group border border-secondary hover:border-accent hover:shadow-md transition-all duration-300 p-8"
              >
                <div className="mb-4">
                  <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>

                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 font-medium mb-2">
                      Problem
                    </h4>
                    <p className="text-gray-700 leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 font-medium mb-2">
                      Solution
                    </h4>
                    <p className="text-gray-700 leading-relaxed">{project.solution}</p>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 font-medium mb-2">
                      Outcome
                    </h4>
                    <p className="text-gray-700 leading-relaxed text-accent font-medium">{project.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="section border-t border-secondary">
        <div className="container flex justify-between items-center">
          <Link href="/thinking" className="text-accent font-medium hover:text-accent/80">
            ← Back to thinking
          </Link>
          <Link href="/about" className="text-accent font-medium hover:text-accent/80">
            About →
          </Link>
        </div>
      </section>
    </div>
  )
}
