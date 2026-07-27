'use client'

import Link from 'next/link'

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 border-b border-secondary">
        <div className="container">
          <h1 className="font-display text-5xl font-bold mb-6">About</h1>
          <p className="text-lg text-gray-700 max-w-prose leading-relaxed">
            The story behind the thinking.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container max-w-prose">
          <h2 className="text-3xl font-bold mb-6">The Story</h2>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              My name is Shaas. I'm an AI strategy and implementation consultant. I work with organizations to think about capability—how technology amplifies human judgment, how to design for human-AI collaboration, how to make invisible thinking visible.
            </p>

            <p>
              I got here through a non-linear path. Started in engineering. Moved into product. Then into strategy. At each point, the thread has been the same: understanding how systems work, how people make decisions, how technology changes both.
            </p>

            <h3 className="text-2xl font-bold mt-12 mb-4">The Philosophy</h3>

            <p>
              I believe technology should make people more capable. Not replace them. Not make them dependent. But more capable—more able to think, decide, create, understand.
            </p>

            <p>
              Most of my work happens in private. Reasoning, frameworks, decision-making—all invisible. This site inverts that. It's meant to make the thinking visible, so others can:
            </p>

            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Understand how I approach problems</li>
              <li>Learn frameworks they can apply themselves</li>
              <li>See the difference between outcomes and reasoning</li>
              <li>Judge whether they want to work together</li>
            </ul>

            <h3 className="text-2xl font-bold mt-12 mb-4">What I Focus On</h3>

            <p>
              <strong>Systems Thinking</strong> — Understanding how complex systems work. Feedback loops, leverage points, emergent behavior. This is the foundation for all good decisions.
            </p>

            <p>
              <strong>Capability Design</strong> — How tools make people more capable. The relationship between humans and technology. How to design for amplification, not replacement.
            </p>

            <p>
              <strong>Clarity</strong> — Making complex ideas understandable. Not dumbing down, but clarifying. Clarity compounds—small improvements in how we think compound over time.
            </p>

            <p>
              <strong>Implementation</strong> — Thinking matters, but only if it gets built. I focus on turning frameworks into reality, getting hands-on with implementation.
            </p>

            <h3 className="text-2xl font-bold mt-12 mb-4">How to Work Together</h3>

            <p>
              I work with small teams, founders, and organizations that want to think more clearly. If you're interested in exploring how technology can amplify capability, let's talk.
            </p>

            <p>
              No aggressive sales. No cookie-cutter solutions. Just honest conversation about what's possible and whether we should work together.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gray-50 border-t border-secondary">
        <div className="container max-w-prose">
          <h2 className="text-3xl font-bold mb-6">Let's talk</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Interested in exploring capability, systems thinking, or how to make technology work better? I'm always interested in conversations with thoughtful people.
          </p>
          <Link
            href="/connect"
            className="inline-block px-8 py-4 bg-primary text-white font-medium hover:bg-gray-900 transition-colors"
          >
            Start a conversation
          </Link>
        </div>
      </section>

      {/* Navigation */}
      <section className="section border-t border-secondary">
        <div className="container flex justify-between items-center">
          <Link href="/work" className="text-accent font-medium hover:text-accent/80">
            ← Back to work
          </Link>
          <Link href="/valor" className="text-accent font-medium hover:text-accent/80">
            VALOR →
          </Link>
        </div>
      </section>
    </div>
  )
}
