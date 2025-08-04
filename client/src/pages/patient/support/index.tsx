import type { NextPage } from 'next';
import Head from 'next/head';
import { PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

const SupportPage: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Head>
        <title>Support | HealOS</title>
        <meta name="description" content="Contact us for support." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h1 className="text-4xl font-bold text-gray-800 font-alegreya mb-8 text-center">
              Contact Support
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <EnvelopeIcon className="h-6 w-6 text-emerald-500" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-800">Email Us</h3>
                  <p className="text-md text-gray-600">support@healos.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <PhoneIcon className="h-6 w-6 text-emerald-500" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-800">Call Us</h3>
                  <p className="text-md text-gray-600">1-800-HEALOS-1</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-800 font-alegreya mb-6 text-center">
                Send us a Message
              </h2>
              <form className="mt-4 space-y-6">
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="Describe your issue in detail..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg font-semibold text-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all duration-300 ease-in-out"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SupportPage;
