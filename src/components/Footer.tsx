import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const sections = [
    { title: 'Thinking', href: '/thinking' },
    { title: 'Work', href: '/work' },
    { title: 'Writing', href: '/writing' },
  ]

  const social = [
    { title: 'Twitter', href: 'https://twitter.com' },
    { title: 'GitHub', href: 'https://github.com' },
    { title: 'LinkedIn', href: 'https://linkedin.com' },
  ]

  return (
    <footer className="border-t border-secondary py-16 mt-24">
      <div className="container">
        <div className="grid grid-cols-3 gap-12 mb-12">
          {/* Sections */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4 text-gray-700">
              Explore
            </h4>
            <ul className="space-y-2">
              {sections.map((section) => (
                <li key={section.href}>
                  <Link href={section.href} className="text-sm text-primary hover:text-accent">
                    {section.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4 text-gray-700">
              Connect
            </h4>
            <ul className="space-y-2">
              {social.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:text-accent">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4 text-gray-700">
              About
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              Making invisible thinking visible. Exploring how technology amplifies human capability.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-secondary pt-8 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            © {currentYear} Shaas. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Built with precision, deployed with care.
          </p>
        </div>
      </div>
    </footer>
  )
}
