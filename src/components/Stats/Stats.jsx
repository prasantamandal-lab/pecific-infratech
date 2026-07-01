function Stats() {
  const stats = [
    {
      number: "500+",
      label: "Projects Completed",
      icon: "🏢",
    },
    {
      number: "200+",
      label: "Verified Engineers",
      icon: "👷",
    },
    {
      number: "300+",
      label: "Trusted Contractors",
      icon: "🦺",
    },
    {
      number: "1500+",
      label: "Skilled Labour",
      icon: "👥",
    },
    {
      number: "25+",
      label: "Cities Covered",
      icon: "📍",
    },
    {
      number: "100%",
      label: "Client Satisfaction",
      icon: "🛡️",
    },
  ];

  return (
    <section className="relative z-20">
      <div className="max-w-[1540px] mx-auto px-6">

        <div className="-mt-10 bg-white rounded-2xl shadow-xl border border-gray-100">

          <div className="grid grid-cols-2 lg:grid-cols-6">

            {stats.map((item, index) => (
              <div
                key={index}
                className="p-6 lg:p-8 text-center border-b lg:border-b-0 lg:border-r last:border-r-0 border-gray-100"
              >
                <div className="text-4xl mb-3">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-bold text-[#031B4E]">
                  {item.number}
                </h3>

                <p className="text-gray-600 text-sm mt-1">
                  {item.label}
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Stats;