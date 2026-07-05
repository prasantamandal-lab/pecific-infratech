// HeroDesktop.jsx
// ==========================
// PART 1
// ==========================

import heroImage from "../../assets/images/hero-construction.jpg";

function HeroDesktop() {
  return (
    <section className="relative overflow-hidden">

      {/* Hero Section */}

      <div className="relative h-[640px]">

        {/* Background Image */}

        <img
          src={heroImage}
          alt="Construction"
          className="absolute inset-0 w-full h-full object-cover scale-[1.18] object-right-bottom"
        />

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#061845]/95 via-[#0B1D4B]/70 to-[#0B1D4B]/25"></div>

        {/* Decorative Circle */}

        <div className="absolute -left-40 -bottom-40 w-[520px] h-[520px] rounded-full bg-[#F97316]/10 blur-3xl"></div>

        <div className="absolute right-0 top-0 w-[350px] h-[350px] rounded-full bg-blue-500/10 blur-3xl"></div>

        {/* Content */}

        <div className="relative z-10 max-w-[1600px] mx-auto h-full flex items-center px-10">

          <div className="max-w-[720px] ml-10">

            {/* Small Title */}

            <span className="inline-flex items-center gap-3 text-[#FF6B00] uppercase tracking-[4px] font-bold text-[15px]">

              <span className="w-10 h-[2px] bg-[#FF6B00]"></span>

              Building Dreams

            </span>

            {/* Main Heading */}

            <h1 className="mt-6 text-white text-[74px] leading-[82px] font-extrabold">

              Building Dreams.

              <br />

              <span className="text-[#FF6B00]">

                Creating Reality.

              </span>

            </h1>

            {/* Description */}

            <p className="mt-8 text-[18px] leading-[38px] text-gray-200 max-w-[650px]">

              Pecific Infratech is your one-stop platform for complete
              construction solutions. Connect with verified professionals,
              trusted contractors and experienced engineers to transform
              your dream into a successful reality.

            </p>

            {/* Buttons */}

            <div className="flex items-center gap-5 mt-10">

              <button className="bg-[#F97316] hover:bg-orange-600 transition-all duration-300 px-10 py-4 rounded-xl font-semibold text-white shadow-2xl">

                Start Your Project →

              </button>

              <button className="border border-white/50 hover:bg-white hover:text-[#031B4E] transition-all duration-300 px-10 py-4 rounded-xl font-semibold text-white">

                Find Experts →

              </button>

            </div>

            {/* Trust */}

            <div className="flex items-center gap-10 mt-14">

              <div>

                <h4 className="font-semibold text-white">

                  Trusted By Thousands

                </h4>

                <div className="flex text-yellow-400 text-lg mt-2">

                  ★★★★★

                </div>

              </div>

              <div className="w-px h-12 bg-white/20"></div>

              <div className="flex -space-x-3">

                <div className="w-11 h-11 rounded-full border-2 border-white bg-gray-200"></div>

                <div className="w-11 h-11 rounded-full border-2 border-white bg-gray-300"></div>

                <div className="w-11 h-11 rounded-full border-2 border-white bg-gray-400"></div>

                <div className="w-11 h-11 rounded-full border-2 border-white bg-gray-500"></div>

              </div>

              <div>

                <h3 className="text-3xl font-bold text-white">

                  4.8/5

                </h3>

                <p className="text-gray-300">

                  1200+ Happy Customers

                </p>

              </div>

            </div>

          </div>

        </div>

                {/* Right Floating Cards */}

        <div className="absolute right-12 top-10 w-[260px]">

          {/* Card 1 */}

          <div className="bg-white rounded-2xl shadow-2xl p-6 hover:-translate-y-1 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-orange-100 flex items-center justify-center text-3xl">
              ✔
            </div>

            <h3 className="mt-4 text-xl font-bold text-[#031B4E]">
              Verified Professionals
            </h3>

            <p className="mt-2 text-gray-600 text-sm leading-6">
              Hire trusted engineers, architects and contractors
              verified by Pecific Infratech.
            </p>

          </div>

          {/* Card 2 */}

          <div className="bg-white rounded-2xl shadow-2xl p-6 mt-5 hover:-translate-y-1 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-3xl">
              🏗
            </div>

            <h3 className="mt-4 text-xl font-bold text-[#031B4E]">
              Quality Assurance
            </h3>

            <p className="mt-2 text-gray-600 text-sm leading-6">
              Every construction stage is monitored for quality,
              durability and safety standards.
            </p>

          </div>

          {/* Card 3 */}

          <div className="bg-white rounded-2xl shadow-2xl p-6 mt-5 hover:-translate-y-1 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center text-3xl">
              ⏱
            </div>

            <h3 className="mt-4 text-xl font-bold text-[#031B4E]">
              On-Time Delivery
            </h3>

            <p className="mt-2 text-gray-600 text-sm leading-6">
              Professional planning ensures every project is
              completed within the committed timeline.
            </p>

          </div>

          {/* Card 4 */}

          <div className="bg-white rounded-2xl shadow-2xl p-6 mt-5 hover:-translate-y-1 transition-all duration-300">

            <div className="w-14 h-14 rounded-xl bg-yellow-100 flex items-center justify-center text-3xl">
              ₹
            </div>

            <h3 className="mt-4 text-xl font-bold text-[#031B4E]">
              Transparent Pricing
            </h3>

            <p className="mt-2 text-gray-600 text-sm leading-6">
              No hidden charges. Clear quotations with complete
              cost transparency from start to finish.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroDesktop;