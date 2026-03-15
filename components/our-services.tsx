import Image from "next/image"

const services = [
  {
    title: "Web Development",
    description:
      "Custom websites built with modern technologies for optimal performance and scalability.",
    image: "/images/service-web-dev.jpg",
  },
  {
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces that enhance user engagement and drive conversions.",
    image: "/images/service-ui-design.jpg",
  },
  {
    title: "E-Commerce Solutions",
    description:
      "Powerful online stores with seamless checkout experiences and inventory management.",
    image: "/images/service-ecommerce.jpg",
  },
]

export function OurServices() {
  return (
    <section id="services" className="py-24 relative bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-purple-500 font-medium mb-4 block">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            What We Offer
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            We provide comprehensive web development services to help your
            business thrive in the digital landscape.
          </p>
        </div>

        {/* Services Gallery */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-purple-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/10"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                <button className="mt-4 text-purple-400 font-medium flex items-center gap-2 group/btn">
                  <a href="https://wa.me/17866846690" target="_blank">Learn More</a>
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
