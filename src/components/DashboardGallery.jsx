const dashboards = [
  {
    title: "Executive Overview",
    image: "/executive-overview.png",
  },
  {
    title: "Customer Analytics",
    image: "/customer-analytics.png",
  },
  {
    title: "Churn Analysis",
    image: "/churn-analysis.png",
  },
  {
    title: "Predictive Analytics",
    image: "/predictive-analytics.png",
  },
  {
    title: "E-Commerce Dashboard",
    image: "/ecommerce-dashboard.png",
  },
];

const DashboardGallery = () => {
  return (
    <section id="dashboards" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Dashboard Gallery
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {dashboards.map((dashboard, index) => (
            <div
              key={index}
              className="
              bg-white/5
              border border-white/10
              rounded-3xl
              overflow-hidden
              hover:scale-105
              transition-all
              duration-300
              "
            >
              <img
                src={dashboard.image}
                alt={dashboard.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-5">
                <h3 className="text-xl font-bold">
                  {dashboard.title}
                </h3>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default DashboardGallery;