function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "📝",
      title: "Post Your Project",
      desc: "Share your requirements with us in simple steps.",
    },
    {
      number: "02",
      icon: "👥",
      title: "Connect with Experts",
      desc: "We match you with verified professionals.",
    },
    {
      number: "03",
      icon: "📄",
      title: "Get Estimates",
      desc: "Receive transparent quotes and compare.",
    },
    {
      number: "04",
      icon: "🏗️",
      title: "Start Construction",
      desc: "Work begins with quality and on-time delivery.",
    },
    {
      number: "05",
      icon: "🤝",
      title: "Handover",
      desc: "Project delivered with satisfaction guaranteed.",
    },
  ];

  return (
    <section className="py-12 bg-[#F8F9FC]">
      <div className="max-w-[1540px] mx-auto px-6">

        <div className="bg-[#031B4E] rounded-3xl px-8 py-10">

          <div className="text-center mb-10">

            <p className="text-[#FF6B00] font-bold uppercase text-sm">
              How It Works
            </p>

            <h2 className="text-white text-4xl font-bold mt-2">
              Simple Steps, Seamless Experience
            </h2>

          </div>

          <div className="grid lg:grid-cols-5 gap-6">

            {steps.map((step, index) => (
              <div
                key={index}
                className="text-center text-white relative"
              >
                <div className="text-5xl mb-4">
                  {step.icon}
                </div>

                <h4 className="text-[#FFB366] font-bold">
                  {step.number}
                </h4>

                <h3 className="font-bold text-lg mt-2">
                  {step.title}
                </h3>

                <p className="text-gray-300 text-sm mt-3 leading-6">
                  {step.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;