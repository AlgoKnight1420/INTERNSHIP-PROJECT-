import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <div 
        className="relative py-32 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          backgroundImage: `url('https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6388d116-5e30-49eb-b2a9-310b86b2c46b.png')`,
          backgroundBlendMode: 'overlay',
          backgroundColor: 'rgba(0, 0, 0, 0.5)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-purple-900/70"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About Client Router
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Revolutionizing web navigation with cutting-edge React Router technology
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Client Router was born from a passion for creating seamless web experiences. 
                We noticed that many React applications struggled with complex routing setups 
                and wanted to provide a solution that was both powerful and easy to use.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our team of experienced developers has worked on countless projects, 
                and we've distilled our knowledge into this comprehensive routing solution. 
                We believe that great navigation should be accessible to everyone.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600 mb-2">50K+</div>
                  <div className="text-gray-600">Developers Served</div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8">
                <img 
                  src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6388d116-5e30-49eb-b2a9-310b86b2c46b.png" 
                  alt="Modern development team collaborating on React Router implementation in a bright office environment"
                  className="rounded-xl shadow-lg w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section with Background */}
      <div 
        className="py-20 relative"
        style={{
          backgroundImage: `url('https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6388d116-5e30-49eb-b2a9-310b86b2c46b.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gray-900/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-300">
              Passionate developers dedicated to creating the best routing experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="text-center bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:shadow-lg transition-all">
              <div className="w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">JD</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">John Developer</h3>
              <p className="text-blue-300 font-medium mb-4">Lead React Engineer</p>
              <p className="text-gray-300">
                8+ years of experience in React development and routing solutions
              </p>
            </div>

            {/* Team Member 2 */}
            <div className="text-center bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:shadow-lg transition-all">
              <div className="w-32 h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">SD</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">Sarah Designer</h3>
              <p className="text-blue-300 font-medium mb-4">UI/UX Specialist</p>
              <p className="text-gray-300">
                Creating beautiful and intuitive user interfaces for modern web applications
              </p>
            </div>

            {/* Team Member 3 */}
            <div className="text-center bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:shadow-lg transition-all">
              <div className="w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">MA</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">Mike Architect</h3>
              <p className="text-blue-300 font-medium mb-4">Solution Architect</p>
              <p className="text-gray-300">
                Designing scalable and maintainable application architectures
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Our Mission
          </h2>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            To empower developers with tools that make web navigation simple, 
            intuitive, and powerful. We believe that great routing should be 
            the foundation of every exceptional web application.
          </p>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Why Choose Us?
            </h3>
            <ul className="text-left text-gray-600 space-y-3 max-w-2xl mx-auto">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                Comprehensive documentation and examples
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                Regular updates and security patches
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                Active community support
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                Performance-optimized solutions
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

