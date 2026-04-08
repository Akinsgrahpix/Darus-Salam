import React from "react";

const Contact = () => {
  return (
    <section dir="ltr" className="pt-32 pb-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 md:px-12">

        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-green-900 text-center mb-4">
          Contact Us
        </h2>

        <p className="text-green-700 text-lg md:text-xl text-center mb-12">
          We would be happy to hear from you for inquiries or registration information.
        </p>

        <div className="md:flex md:gap-12">

          {/* Contact Form */}
          <div className="md:w-1/2 bg-white rounded-xl shadow-lg p-8 mb-8 md:mb-0">
            <form className="flex flex-col gap-4">

              <input 
                type="text" 
                placeholder="Full Name" 
                className="border border-gray-300 rounded-lg px-4 py-2 text-left focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input 
                type="email" 
                placeholder="Email Address" 
                className="border border-gray-300 rounded-lg px-4 py-2 text-left focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <textarea 
                placeholder="Write your message here..." 
                rows="5"
                className="border border-gray-300 rounded-lg px-4 py-2 text-left focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <button 
                type="submit" 
                className="bg-green-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-800 transition"
              >
                Send Message
              </button>

            </form>
          </div>

          {/* Contact Info */}
          <div className="md:w-1/2 flex flex-col justify-center space-y-6 text-left">

            <div>
              <h3 className="text-xl font-semibold text-green-900 mb-2">
                Address
              </h3>
              <p className="text-gray-700">
                123 Darus-Salam Street, Oyo State, Nigeria
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-green-900 mb-2">
                Phone
              </h3>
              <p className="text-gray-700">
                +234 801 234 5678
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-green-900 mb-2">
                Email
              </h3>
              <p className="text-gray-700">
                info@darussalam.org
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;