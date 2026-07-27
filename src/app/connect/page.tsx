'use client'

import Link from 'next/link'

const conversationTypes = [
  {
    title: 'Strategy Session',
    description: 'Exploring how to think about a specific problem. Frameworks and approach.',
    duration: '60 minutes',
  },
  {
    title: 'Capability Design',
    description: 'How to design technology that amplifies human capability. Deep dive.',
    duration: '90 minutes',
  },
  {
    title: 'Implementation',
    description: 'Getting hands-on. Building systems, frameworks, or thinking infrastructure.',
    duration: 'Variable',
  },
  {
    title: 'Collaboration',
    description: 'Working together on a project or initiative. Longer-term engagement.',
    duration: 'Ongoing',
  },
]

export default function ConnectPage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 border-b border-secondary">
        <div className="container">
          <h1 className="font-display text-5xl font-bold mb-6">Connect</h1>
          <p className="text-lg text-gray-700 max-w-prose leading-relaxed">
            Let's explore how technology can amplify capability.
          </p>
        </div>
      </section>

      {/* Conversation Types */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12">Types of Conversations</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {conversationTypes.map((type) => (
              <div key={type.title} className="border border-secondary p-8 hover:border-accent transition-colors">
                <h3 className="text-xl font-bold mb-3">{type.title}</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{type.description}</p>
                <p className="text-sm text-gray-500">{type.duration}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section bg-gray-50 border-t border-secondary">
        <div className="container max-w-prose">
          <h2 className="text-3xl font-bold mb-8">Start a Conversation</h2>

          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 border border-secondary focus:border-accent focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-secondary focus:border-accent focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                What would you like to explore?
              </label>
              <textarea
                id="message"
                rows={5}
                className="w-full px-4 py-3 border border-secondary focus:border-accent focus:outline-none transition-colors"
                placeholder="Tell me about what you're thinking about..."
              />
            </div>

            <button
              type="submit"
              className="px-8 py-4 bg-primary text-white font-medium hover:bg-gray-900 transition-colors"
            >
              Send
            </button>
          </form>

          <div className="mt-12 pt-12 border-t border-secondary">
            <h3 className="text-lg font-bold mb-4">Other Ways to Connect</h3>
            <ul className="space-y-2 text-gray-700">
              <li>
                <a href="https://twitter.com" className="text-accent hover:text-accent/80">
                  Twitter
                </a>
                {' '} — For thoughts and conversations
              </li>
              <li>
                <a href="https://github.com" className="text-accent hover:text-accent/80">
                  GitHub
                </a>
                {' '} — For code and implementation
              </li>
              <li>
                <a href="https://linkedin.com" className="text-accent hover:text-accent/80">
                  LinkedIn
                </a>
                {' '} — For professional connections
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="section border-t border-secondary">
        <div className="container flex justify-between items-center">
          <Link href="/valor" className="text-accent font-medium hover:text-accent/80">
            ← Back to VALOR
          </Link>
          <Link href="/" className="text-accent font-medium hover:text-accent/80">
            Home →
          </Link>
        </div>
      </section>
    </div>
  )
}
