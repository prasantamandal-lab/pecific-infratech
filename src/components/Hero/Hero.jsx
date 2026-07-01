import heroImage from "../../assets/images/hero-construction.jpg";

function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[640px] overflow-hidden">
        
        {/* Background Image */}
        <img
          src={heroImage}
          alt="Construction"
          className="absolute inset-0 w-full h-full object-cover scale-[1.18] object-right-bottom"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061845]/90 via-[#0B1D4B]/60 to-[#0B1D4B]/20"></div>

        {/* Main Content */}
        <div className="relative z-10 max-w-[1600px] mx-auto px-8 h-full flex items-center">

          <div className="max-w-[700px] text-white ml-10 mt-12">
            <h4 className="text-[#FF6B00] text-[15px] font-bold uppercase tracking-[3px] mb-4">
              BUILDING DREAMS.
            </h4>

            <h1 className="text-[72px] leading-[78px] font-bold">
              Building Dreams.
              <br />
              <span className="text-[#FF6B00]">
                Creating Reality.
              </span>
            </h1>

            <p className="mt-6 text-[18px] leading-[38px] text-gray-200">
              Pecific Infratech is your one-stop platform for complete
              construction solutions. Connect with verified experts and turn
              your dream project into reality with quality, transparency and
              trust.
            </p>

            {/* Buttons */}
            <div className="flex gap-5 mt-8">

              <button className="bg-[#FF6B00] px-10 py-4 rounded-lg font-semibold text-white hover:bg-orange-600 transition">
                Start Your Project →
              </button>

              <button className="border border-white px-10 py-4 rounded-lg font-semibold text-white">
                Find Experts →
              </button>

            </div>

            {/* Trust Section */}
            <div className="flex items-center gap-8 mt-10">

              <div>
                <h4 className="font-semibold text-white">
                  Trusted By Thousands
                </h4>

                <div className="flex gap-1 text-yellow-400 text-lg mt-1">
                  ★★★★★
                </div>
              </div>

              <div className="h-10 w-[1px] bg-white/20"></div>

              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gray-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gray-500 border-2 border-white"></div>
              </div>

              <div>
                <h4 className="text-3xl font-bold">
                  4.8/5
                </h4>

                <p className="text-gray-300 text-sm">
                  (1200+ Reviews)
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Floating Cards */}

        <div className="absolute right-12 top-10 w-[240px] bg-white rounded-2xl shadow-xl px-6 py-5">
          <h3 className="font-semibold text-[#031B4E]">
            Verified Professionals
          </h3>
        </div>

        <div className="absolute right-12 top-36 w-[240px] bg-white rounded-2xl shadow-xl px-6 py-5">
          <h3 className="font-semibold text-[#031B4E]">
            Quality Assurance
          </h3>
        </div>

        <div className="absolute right-12 top-62 w-[240px] bg-white rounded-2xl shadow-xl px-6 py-5">
          <h3 className="font-semibold text-[#031B4E]">
            On-Time Delivery
          </h3>
        </div>

        <div className="absolute right-12 top-[22rem] w-[240px] bg-white rounded-2xl shadow-xl px-6 py-5">
          <h3 className="font-semibold text-[#031B4E]">
            Transparent Pricing
          </h3>
        </div>

      </div>
    </section>
  );
}

export default Hero;