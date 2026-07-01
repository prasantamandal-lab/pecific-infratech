function Testimonials() {
  const reviews = [
    {
      name: "Rakesh Patel",
      city: "Bhubaneswar",
      review:
        "Pecific Infratech made our dream home a reality. The team was professional, transparent and delivered on time.",
    },
    {
      name: "Sunita Sahoo",
      city: "Cuttack",
      review:
        "Excellent service and support throughout our commercial project. Highly recommended for quality construction.",
    },
    {
      name: "Amit Kumar",
      city: "Puri",
      review:
        "Amazing experience! The interiors designed by their team are simply outstanding.",
    },
    {
      name: "Priya Mohanty",
      city: "Rourkela",
      review:
        "Very professional team and the project was completed within the given timeline and budget.",
    },
  ];

  return (
    <section className="py-16 bg-[#F8F9FC]">
      <div className="max-w-[1540px] mx-auto px-6">

        <div className="text-center mb-10">

          <p className="text-[#FF6B00] font-bold uppercase text-sm">
            What Our Clients Say
          </p>

          <h2 className="text-4xl font-bold text-[#031B4E] mt-2">
            Trusted By Happy Customers
          </h2>

        </div>

        <div className="grid lg:grid-cols-4 gap-6">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <div className="text-[#FF6B00] text-3xl mb-4">
                ❝
              </div>

              <p className="text-gray-600 leading-7 min-h-[120px]">
                {review.review}
              </p>

              <div className="mt-6">

                <h4 className="font-bold text-[#031B4E]">
                  {review.name}
                </h4>

                <p className="text-gray-500 text-sm">
                  {review.city}
                </p>

                <div className="text-yellow-400 mt-2">
                  ★★★★★
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;