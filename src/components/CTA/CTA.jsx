function CTA() {
  return (
    <section className="bg-[#F8F9FC] py-10">
      <div className="max-w-[1540px] mx-auto px-6">

        <div className="relative overflow-hidden rounded-3xl bg-[#031B4E] py-14 px-8 text-center">

          {/* Background Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1504307651254-35680f356dfd')] bg-cover bg-center"></div>
          </div>

          <div className="relative z-10">

            <h2 className="text-white text-4xl font-bold">
              Ready To Build Your Dream Project?
            </h2>

            <p className="text-gray-300 mt-3 text-lg">
              Let's connect you with the right experts today!
            </p>

            <button className="mt-8 bg-[#FF6B00] hover:bg-orange-600 transition px-10 py-4 rounded-xl text-white font-semibold">
              Start Your Project Now →
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CTA;