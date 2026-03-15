export function AboutUs() {
  const stats = [
    { value: "100+", label: "Projects Delivered" },
    { value: "70+", label: "Happy Clients" },
    { value: "3+", label: "Years Experience" },
    { value: "24/7", label: "Support" },
  ]

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="text-purple-500 font-medium mb-4 block">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
              Crafting Digital Excellence Since 2022
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed text-left">
              At Norb, we believe in the power of exceptional web experiences.
              We specialize in crafting innovative web development solutions tailored to 
              businesses of all sizes—from ambitious startups to established enterprises. 
              Whether you’re building your first online 
              presence or optimizing complex systems, we’re here to help you grow, adapt, 
              and succeed in the digital world.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We specialize in modern web technologies and frameworks, ensuring
              your digital presence is fast, secure, and built to scale. From
              startups to enterprises, we deliver solutions tailored to your
              unique needs.
            </p>

            {/* <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-purple-700 text-white font-medium hover:from-purple-500 hover:to-purple-600 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25">
              Learn More About Us
            </button> */}
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-card border border-border hover:border-purple-500/50 transition-all duration-300 hover:scale-105 group"
              >
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent mb-2 group-hover:from-purple-300 group-hover:to-purple-500 transition-all duration-300">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
