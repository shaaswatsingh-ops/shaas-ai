'use client'

import Link from 'next/link'

export default function ValorPage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 border-b border-secondary">
        <div className="container">
          <h1 className="font-display text-5xl font-bold mb-6">VALOR</h1>
          <p className="text-lg text-gray-700 max-w-prose leading-relaxed">
            Vision. What we're building and why.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container max-w-prose">
          <h2 className="text-3xl font-bold mb-8">The Vision</h2>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            <p className="text-lg font-medium text-primary">
              VALOR is a system for making thinking visible and actionable. It turns individual thinking into organizational capability.
            </p>

            <h3 className="text-2xl font-bold mt-12 mb-4">What Problem Does It Solve?</h3>

            <p>
              Most organizations have brilliant people with brilliant thinking. But that thinking stays private. It doesn't compound. Each new person reinvents the wheel.
            </p>

            <p>
              VALOR changes that. It makes thinking:
            </p>

            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><strong>Visible</strong> — You can see how decisions are made, not just what was decided</li>
              <li><strong>Reusable</strong> — Frameworks and mental models work across contexts</li>
              <li><strong>Improvable</strong> — Thinking gets better through iteration and feedback</li>
              <li><strong>Scalable</strong> — Organizational thinking compounds, not repeats</li>
            </ul>

            <h3 className="text-2xl font-bold mt-12 mb-4">How It Works</h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-bold mb-2">Capture</h4>
                <p>
                  Document the thinking behind decisions. Not just the decision, but the reasoning. What was the question? What did we consider? What would change our minds?
                </p>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-2">Connect</h4>
                <p>
                  Find relationships between ideas. This thinking connects to that framework. This decision uses this mental model. Build a knowledge network.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-2">Compound</h4>
                <p>
                  Reuse thinking. New problems hit existing frameworks. New people benefit from previous reasoning. Thinking becomes an asset, not a liability.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-2">Clarify</h4>
                <p>
                  Through the process, thinking gets clearer. Ambiguities become obvious. Assumptions get named. Understanding improves.
                </p>
              </div>
            </div>

            <h3 className="text-2xl font-bold mt-12 mb-4">Roadmap</h3>

            <div className="space-y-6">
              <div className="border-l-2 border-accent pl-6">
                <h4 className="text-lg font-bold mb-2">Phase 1: Foundation (Now)</h4>
                <p className="text-sm text-gray-600 mb-2">Making this site, showing thinking in public</p>
                <p>
                  Document the frameworks, thinking, and reasoning. Make it visible. See if the model works.
                </p>
              </div>

              <div className="border-l-2 border-secondary pl-6">
                <h4 className="text-lg font-bold mb-2">Phase 2: Platform (Q2 2024)</h4>
                <p className="text-sm text-gray-600 mb-2">Tools for capturing and organizing thinking</p>
                <p>
                  Build the infrastructure for teams to document and share their thinking. Make it easy to capture reasoning.
                </p>
              </div>

              <div className="border-l-2 border-secondary pl-6">
                <h4 className="text-lg font-bold mb-2">Phase 3: Knowledge (Q3 2024)</h4>
                <p className="text-sm text-gray-600 mb-2">Connecting thinking into knowledge networks</p>
                <p>
                  Make the relationships between ideas explicit. Enable discovery and reuse of thinking.
                </p>
              </div>

              <div className="border-l-2 border-secondary pl-6">
                <h4 className="text-lg font-bold mb-2">Phase 4: Intelligence (Q4 2024+)</h4>
                <p className="text-sm text-gray-600 mb-2">AI-powered thinking assistance</p>
                <p>
                  Use AI to surface relevant thinking, suggest connections, help clarify. Thinking as a collaborative process.
                </p>
              </div>
            </div>

            <h3 className="text-2xl font-bold mt-12 mb-4">Who Is This For?</h3>

            <p>
              Organizations that believe thinking is their competitive advantage. Teams that want to compound learning. People who believe clarity is power.
            </p>

            <p>
              Not for organizations that want a tool. For organizations that want a system for thinking better together.
            </p>

            <h3 className="text-2xl font-bold mt-12 mb-4">The Bigger Picture</h3>

            <p>
              This is about technology amplifying capability. Not replacing human judgment, but making it visible, reusable, and improvable. 
            </p>

            <p>
              That's what VALOR is trying to enable: organizations that think more clearly, decide better, and learn faster.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="section border-t border-secondary">
        <div className="container flex justify-between items-center">
          <Link href="/about" className="text-accent font-medium hover:text-accent/80">
            ← Back to about
          </Link>
          <Link href="/" className="text-accent font-medium hover:text-accent/80">
            Home →
          </Link>
        </div>
      </section>
    </div>
  )
}
