import logo from "../../assets/images/logo.png";

function Navbar() {
  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden lg:block bg-[#031B4E] text-white">
        <div className="max-w-[1600px] mx-auto h-[72px] px-8 flex items-center justify-between">

          {/* Left */}
          <div className="flex items-center gap-3">
  <img
    src={logo}
    alt="Pecific Infratech"
    className="h-[75px] w-auto object-contain"
  />

  <div className="text-white leading-6">
    <p className="text-[16px] font-medium">
      Sapno Ka Ghar,
    </p>

    <p className="text-[16px] font-medium">
      Ab Experts Ke Sath
    </p>
  </div>
</div>
          {/* Center Menu */}
          <div className="flex items-center gap-10 text-[15px] font-medium">

            <a href="#" className="relative">
              Home
              <span className="absolute left-0 -bottom-3 w-full h-[3px] bg-[#FF6B00] rounded-full"></span>
            </a>

            <a href="#">Services</a>
            <a href="#">Find Experts</a>
            <a href="#">Projects</a>
            <a href="#">How It Works</a>
            <a href="#">About Us</a>
            <a href="#">Resources</a>
            <a href="#">Contact Us</a>

          </div>

          {/* Right */}
          <div className="flex items-center gap-6">

            <span className="text-[14px]">
              +91 91234 56789
            </span>

            <button className="bg-[#FF6B00] hover:bg-orange-600 transition px-6 py-3 rounded-lg font-semibold">
              Start Your Project
            </button>

          </div>

        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className="lg:hidden bg-[#031B4E] text-white">
        <div className="h-[76px] px-5 flex items-center justify-between">

          <div>
            <h1 className="text-[18px] font-bold">
              Pecific
            </h1>

            <p className="text-[13px] font-bold text-[#FF6B00]">
              INFRATECH
            </p>
          </div>

          <div className="flex items-center gap-3">

            <button className="w-12 h-12 border border-gray-500 rounded-xl flex items-center justify-center">
              📞
            </button>

            <button className="w-12 h-12 border border-gray-500 rounded-xl flex items-center justify-center text-2xl">
              ☰
            </button>

          </div>

        </div>
      </nav>
    </>
  );
}

export default Navbar;