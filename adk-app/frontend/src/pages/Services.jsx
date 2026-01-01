import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const Services = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <SEO 
        title="Our Expertise" 
        description="Explore our services in Data Science, Analytics, and Full-Stack Web Development."
      />
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Our Expertise
          </h1>
          <p className="mt-4 text-xl text-blue-100 max-w-3xl mx-auto">
            From data-driven insights to robust software solutions, we provide
            comprehensive services to elevate your business.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Service 1: Data Science */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
            <div className="h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/60 to-purple-900/40 z-10" />
              <img 
                src="/service-data-science.png" 
                alt="Data Science & Analytics"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 z-20 flex items-center justify-center">
                <svg
                  className="w-20 h-20 text-white opacity-80"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  ></path>
                </svg>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Data Science & Analytics
              </h3>
              <p className="text-gray-600 mb-6">
                Unlock the power of your data with our advanced analytics and
                machine learning solutions.
              </p>
              <ul className="space-y-2 mb-8 text-gray-700">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span> Predictive Modeling
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span> Business Intelligence Dashboards
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span> Data Visualization
                </li>
              </ul>
            </div>
          </div>

          {/* Service 2: Software Development */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
            <div className="h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-cyan-900/40 z-10" />
              <img 
                src="/service-fullstack-dev.png" 
                alt="Full-Stack Development"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 z-20 flex items-center justify-center">
                <svg
                  className="w-20 h-20 text-white opacity-80"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  ></path>
                </svg>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Full-Stack Development
              </h3>
              <p className="text-gray-600 mb-6">
                Build scalable, modern web applications tailored to your business needs using the latest technologies.
              </p>
              <ul className="space-y-2 mb-8 text-gray-700">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span> Custom Web Applications
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span> API Development & Integration
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span> Cloud Solutions (AWS, Azure)
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* CTA */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to start your project?
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
