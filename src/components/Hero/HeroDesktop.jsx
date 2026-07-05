import heroImage from "../../assets/images/hero-construction.jpg";

function HeroDesktop() {
  return (
    <section className="relative w-full h-[640px] overflow-hidden">

      {/* Background Image */}
      <img
        src={heroImage}
        alt="Construction"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#061845]/90 via-[#0B1D4B]/70 to-[#0B1D4B]/30"></div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-10 h-full flex items-center justify-between">

        {/* LEFT CONTENT */}
        <div className="w-[60%] text-white">

          <h4 className="text-[#FF6B00] text-sm font-bold tracking-widest mb-4">
            BUILDING DREAMS.
          </h4>

          <h1 className="text-6xl font-bold leading-[1.1]">
            Building Dreams.
            <br />
            <span className="text-[#FF6B00]">
              Creating Reality.
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-200 max-w-[600px] leading-7">
            Pecific Infratech is your one-stop platform for complete construction solutions.
            Connect with verified experts and turn your dream project into reality with quality,
            transparency and trust.
          </p>

          {/* Buttons */}
          <div className="flex gap-5 mt-8">

            <button className="bg-[#FF6B00] px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition">
              Start Your Project →
            </button>

            <button className="border border-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition">
              Find Experts →
            </button>

          </div>

          {/* Trust Section */}
          <div className="flex items-center gap-6 mt-10">

            <div>
              <h4 className="font-semibold">Trusted By Thousands</h4>
              <div className="text-yellow-400 text-lg">★★★★★</div>
            </div>

            <div className="w-px h-10 bg-white/30"></div>

            <div>
              <h4 className="text-3xl font-bold">4.8/5</h4>
              <p className="text-sm text-gray-300">(1200+ Reviews)</p>
            </div>

          </div>

        </div>

        {/* RIGHT FLOATING CARDS (CLEAN FIXED POSITION) */}
        <div className="relative w-[40%] flex justify-end">

          <div className="space-y-6">

            <div className="w-[260px] bg-white rounded-2xl shadow-xl px-6 py-5">
              <h3 className="font-semibold text-[#031B4E]">
                Verified Professionals
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Hire trusted engineers & contractors.
              </p>
            </div>

            <div className="w-[260px] bg-white rounded-2xl shadow-xl px-6 py-5">
              <h3 className="font-semibold text-[#031B4E]">
                Quality Assurance
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Monitored construction quality.
              </p>
            </div>

            <div className="w-[260px] bg-white rounded-2xl shadow-xl px-6 py-5">
              <h3 className="font-semibold text-[#031B4E]">
                On-Time Delivery
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Project delivery guarantee.
              </p>
            </div>

            <div className="w-[260px] bg-white rounded-2xl shadow-xl px-6 py-5">
              <h3 className="font-semibold text-[#031B4E]">
                Transparent Pricing
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                No hidden charges policy.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default HeroDesktop;