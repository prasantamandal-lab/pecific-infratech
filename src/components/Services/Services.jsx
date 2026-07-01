function Services() {
  const services = [
    {
      icon: "🏠",
      title: "Residential Construction",
      description:
        "Build your dream home with strong foundation and premium quality.",
      color: "text-orange-500",
    },
    {
      icon: "🏢",
      title: "Commercial Construction",
      description:
        "Offices, shops, warehouses and commercial spaces we excel in.",
      color: "text-blue-500",
    },
    {
      icon: "🛋️",
      title: "Interior Design & Execution",
      description:
        "Modern, elegant and functional interiors that reflect your style.",
      color: "text-green-500",
    },
    {
      icon: "📐",
      title: "Architecture & Design",
      description:
        "Creative architectural designs that blend beauty with functionality.",
      color: "text-purple-500",
    },
  ];

  return (
    <section className="bg-[#F8F9FC] py-20">
      <div className="max-w-[1540px] mx-auto px-6">

        <div className="grid lg:grid-cols-5 gap-8">

          {/* Left Content */}
          <div className="lg:col-span-2">

            <h4 className="text-[#FF6B00] font-bold uppercase text-sm tracking-wider mb-3">
              Our Services
            </h4>

            <h2 className="text-5xl font-bold text-[#031B4E] leading-tight">
              Complete Construction Solutions
              <br />
              <span className="text-blue-600">
                Under One Roof
              </span>
            </h2>

            <p className="mt-6 text-gray-600 text-lg leading-8">
              From planning to handover, we provide end-to-end
              construction services with quality, transparency
              and trust.
            </p>

            <button className="mt-8 border-2 border-blue-500 text-blue-600 px-8 py-3 rounded-xl font-semibold">
              View All Services →
            </button>

          </div>

          {/* Right Cards */}
          <div className="lg:col-span-3 grid md:grid-cols-2 gap-6">

            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition"
              >
                <div className={`text-5xl mb-5 ${service.color}`}>
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold text-[#031B4E] mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {service.description}
                </p>

                <button className="mt-6 text-blue-600 font-semibold">
                  Learn More →
                </button>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Services;