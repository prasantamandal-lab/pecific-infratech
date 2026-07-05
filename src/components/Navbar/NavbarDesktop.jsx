import logo from "../../assets/images/logo.png";

function NavbarDesktop() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#031B4E]/95 backdrop-blur-md border-b border-white/10">

      <div className="max-w-[1600px] mx-auto h-[82px] px-8 flex items-center justify-between">

        {/* Logo */}

        <div className="flex items-center gap-5">

          <img
            src={logo}
            alt="Pecific Infratech"
            className="w-[58px] h-[58px] object-contain"
          />

          <div>

            <h2 className="text-white text-[22px] font-bold leading-none">
              Pecific
            </h2>

            <p className="text-[#FF6B00] font-bold tracking-widest text-sm mt-1">
              INFRATECH
            </p>

          </div>

        </div>

        {/* Menu */}

        <div className="flex items-center gap-9">

          <a href="#" className="text-white font-medium hover:text-[#FF6B00] transition">
            Home
          </a>

          <a href="#" className="text-white font-medium hover:text-[#FF6B00] transition">
            About
          </a>

          <a href="#" className="text-white font-medium hover:text-[#FF6B00] transition">
            Services
          </a>

          <a href="#" className="text-white font-medium hover:text-[#FF6B00] transition">
            Projects
          </a>

          <a href="#" className="text-white font-medium hover:text-[#FF6B00] transition">
            Experts
          </a>

          <a href="#" className="text-white font-medium hover:text-[#FF6B00] transition">
            Resources
          </a>

          <a href="#" className="text-white font-medium hover:text-[#FF6B00] transition">
            Contact
          </a>

        </div>

        {/* Right */}

        <div className="flex items-center gap-5">

          <div className="text-right">

            <p className="text-gray-300 text-xs">
              Call Anytime
            </p>

            <h3 className="text-white font-bold">
              +91 91234 56789
            </h3>

          </div>

          <button className="bg-[#FF6B00] hover:bg-orange-600 transition px-7 py-3 rounded-xl text-white font-semibold shadow-lg">
            Start Project
          </button>

        </div>

      </div>

    </nav>
  );
}

export default NavbarDesktop;