'use client'

import Link from 'next/link'

const articles = [
  {
    id: 1,
    title: 'The Capability Thesis: Technology as Amplifier, Not Replacement',
    excerpt: 'Why the question isn\'t whether AI will replace humans, but how to design systems that make humans more capable.',
    readTime: '8 min read',
    date: 'January 2024',
  },
  {
    id: 2,
    title: 'Clarity Compounds: Small Improvements in Thinking Add Up',
    excerpt: 'How small improvements in clarity compound over time. Why getting 1% better at thinking matters.',
    readTime: '6 min read',
    date: 'December 2023',
  },
  {
    id: 3,
    title: 'Systems Thinking in Practice: Finding Leverage',
    excerpt: 'Moving from systems thinking theory to practical application. Where to look for leverage points.',
    readTime: '10 min read',
    date: 'November 2023',
  },
  {
    id: 4,
    title: 'The Difference Between Knowing and Understanding',
    excerpt: 'Why you can know something without understanding it. Why the distinction matters for learning.',
    readTime: '7 min read',
    date: 'October 2023',
  },
  {
    id: 5,
    title: 'Decision Making Under Uncertainty',
    excerpt: 'A framework for making decisions when you don\'t have complete information. Using uncertainty as a feature.',
    readTime: '9 min read',
    date: 'September 2023',
  },
  {
    id: 6,
    title: 'Making Invisible Thinking Visible',
    excerpt: 'Why transparency in thinking matters. How to make the reasoning behind decisions visible to others.',
    readTime: '8 min read',
    date: 'August 2023',
  },
]

export default function WritingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 border-b border-secondary">
        <div className="container">
          <h1 className="font-display text-5xl font-bold mb-6">Writing</h1>
          <p className="text-lg text-gray-700 max-w-prose leading-relaxed">
            Essays and long-form thinking on capability, clarity, and how technology changes us.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="section">
        <div className="container max-w-prose">
          <div className="space-y-8">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group border-b border-gray-200 pb-8 last:border-0 cursor-pointer hover:text-accent transition-colors"
              >
                <div className="mb-2 flex items-center gap-4">
                  <time className="text-sm text-gray-500">{article.date}</time>
                  <span className="text-sm text-gray-500">•</span>
                  <span className="text-sm text-gray-500">{article.readTime}</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">{article.excerpt}</p>
                <a href="#" className="text-accent font-medium hover:text-accent/80">
                  Read more →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section bg-gray-50 border-t border-secondary">
        <div className="container max-w-prose">
          <h2 className="text-2xl font-bold mb-4">Get New Essays</h2>
          <p className="text-gray-700 mb-6">
            Get new writing delivered directly to your inbox. No spam, no tracking. Just thinking.
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 border border-secondary focus:border-accent focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-white font-medium hover:bg-gray-900 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Navigation */}
      <section className="section border-t border-secondary">
        <div className="container flex justify-between items-center">
          <Link href="/work" className="text-accent font-medium hover:text-accent/80">
            ← Back to work
          </Link>
          <Link href="/about" className="text-accent font-medium hover:text-accent/80">
            About →
          </Link>
        </div>
      </section>
    </div>
  )
}
