// HeroMobile.jsx

import heroImage from "../../assets/images/hero-construction.jpg";

function HeroMobile() {
  return (
    <section className="relative overflow-hidden">

      {/* Hero */}

      <div className="relative min-h-screen">

        {/* Background */}

        <img
          src={heroImage}
          alt="Construction"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-b from-[#031B4E]/85 via-[#031B4E]/70 to-[#031B4E]/95"></div>

        {/* Content */}

        <div className="relative z-20 px-6 pt-28 pb-12">

          {/* Small Title */}

          <div className="flex items-center gap-3">

            <div className="w-10 h-[2px] bg-[#FF6B00]"></div>

            <span className="uppercase tracking-[3px] text-xs font-bold text-[#FF6B00]">
              Building Dreams
            </span>

          </div>

          {/* Heading */}

          <h1 className="text-white text-[46px] leading-[52px] font-extrabold mt-6">

            Building
            <br />

            <span className="text-[#FF6B00]">
              Dreams.
            </span>

            <br />

            Creating
            <br />

            Reality.

          </h1>

          {/* Description */}

          <p className="mt-6 text-[16px] leading-8 text-gray-200">

            Pecific Infratech connects homeowners with verified
            engineers, architects and contractors to deliver
            premium construction services with complete
            transparency and trust.

          </p>

          {/* Buttons */}

          <div className="flex flex-col gap-4 mt-8">

            <button className="bg-[#FF6B00] py-4 rounded-xl text-white font-semibold text-lg">

              Start Your Project →

            </button>

            <button className="border border-white rounded-xl py-4 text-white font-semibold">

              Find Experts →

            </button>

          </div>

          {/* Trust */}

          <div className="mt-10">

            <p className="text-white font-semibold">

              Trusted By Thousands

            </p>

            <div className="flex text-yellow-400 text-lg mt-2">

              ★★★★★

            </div>

            <div className="flex items-center justify-between mt-5">

              <div className="flex -space-x-3">

                <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white"></div>

                <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white"></div>

                <div className="w-10 h-10 rounded-full bg-gray-400 border-2 border-white"></div>

                <div className="w-10 h-10 rounded-full bg-gray-500 border-2 border-white"></div>

              </div>

              <div className="text-right">

                <h3 className="text-white text-3xl font-bold">

                  4.8/5

                </h3>

                <p className="text-gray-300 text-sm">

                  1200+ Reviews

                </p>

              </div>

            </div>

          </div>

          {/* Features */}

          <div className="grid grid-cols-2 gap-4 mt-12">

            <div className="bg-white rounded-2xl p-5 shadow-xl">

              <div className="text-3xl">✔</div>

              <h3 className="mt-3 font-bold text-[#031B4E]">

                Verified
                <br />
                Experts

              </h3>

            </div>

            <div className="bg-white rounded-2xl p-5 shadow-xl">

              <div className="text-3xl">🏗</div>

              <h3 className="mt-3 font-bold text-[#031B4E]">

                Quality
                <br />
                Assurance

              </h3>

            </div>

            <div className="bg-white rounded-2xl p-5 shadow-xl">

              <div className="text-3xl">⏱</div>

              <h3 className="mt-3 font-bold text-[#031B4E]">

                On-Time
                <br />
                Delivery

              </h3>

            </div>

            <div className="bg-white rounded-2xl p-5 shadow-xl">

              <div className="text-3xl">₹</div>

              <h3 className="mt-3 font-bold text-[#031B4E]">

                Transparent
                <br />
                Pricing

              </h3>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroMobile;