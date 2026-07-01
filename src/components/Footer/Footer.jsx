function Footer() {
  return (
    <footer className="bg-[#031B4E] text-white pt-16 pb-8">
      <div className="max-w-[1540px] mx-auto px-6">

        <div className="grid lg:grid-cols-6 gap-10">

          {/* Company */}
          <div className="lg:col-span-1">

            <h2 className="text-3xl font-bold">
              Pecific
            </h2>

            <p className="text-[#FF6B00] font-bold">
              INFRATECH
            </p>

            <p className="mt-4 text-gray-300 leading-7">
              Building dreams with trust,
              quality and commitment.
            </p>

            <div className="flex gap-3 mt-6">

              <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
                f
              </div>

              <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
                ig
              </div>

              <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
                in
              </div>

              <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
                ▶
              </div>

            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>Home</li>
              <li>About Us</li>
              <li>Projects</li>
              <li>How It Works</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Services
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>Residential Construction</li>
              <li>Commercial Construction</li>
              <li>Interior Design</li>
              <li>Architecture & Design</li>
              <li>All Services</li>
            </ul>
          </div>

          {/* Professionals */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              For Professionals
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>Register as Contractor</li>
              <li>Register as Engineer</li>
              <li>Labour Registration</li>
              <li>Partner With Us</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Resources
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>Blog</li>
              <li>FAQs</li>
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>

            <h3 className="font-bold text-lg mb-5">
              Newsletter
            </h3>

            <p className="text-gray-300 mb-4">
              Subscribe to get updates and latest offers.
            </p>

            <div className="flex overflow-hidden rounded-lg">

              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 text-black outline-none"
              />

              <button className="bg-[#FF6B00] px-5">
                →
              </button>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col lg:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-sm">
            © 2026 Pecific Infratech. All Rights Reserved.
          </p>

          <p className="text-gray-400 text-sm">
            Made with ❤️ in India
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;