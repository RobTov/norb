import Link from "next/link"

export function Footer() {
  return (
    <footer id="contact" className="py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <img src="/images/logo-rbg.png" alt="logo" width={"150px"} />
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Transforming ideas into powerful web solutions that drive business
              growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Contact"].map((link) => (
                <li key={link}>
                  <Link
                    href={`#${link.toLowerCase()}`}
                    className="text-muted-foreground hover:text-purple-400 transition-colors duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Services</h4>
            <ul className="space-y-3">
              {[
                "Web Development",
                "UI/UX Design",
                "E-Commerce",
                "Maintenance",
              ].map((service) => (
                <li key={service}>
                  <span className="text-muted-foreground hover:text-purple-400 transition-colors duration-300 cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contact</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>noveldelgado4@gmail.com</li>
              <li>+1 (786) 684-6690</li>
              <li>Arlington, TX</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            2026 Norb. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {["GitHub"].map((social) => (
              <Link
                key={social}
                target="_blank"
                href="https://github.com/RobTov"
                className="text-muted-foreground hover:text-purple-400 transition-colors duration-300 text-sm"
              >
                {social}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
