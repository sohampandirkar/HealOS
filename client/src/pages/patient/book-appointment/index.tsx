import type { NextPage } from 'next';
import Head from 'next/head';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = ['Select Date', 'Select Time', 'Enter Details', 'Confirm Booking'];

const BookAppointmentPage: NextPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    name: '',
    email: '',
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Handle final submission
      alert('Booking Confirmed!');
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <Head>
        <title>Book Appointment | HealOS</title>
        <meta name="description" content="Book an appointment with a doctor." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="p-8">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8 font-alegreya-sans">{steps[currentStep]}</h1>
          
          <div className="mb-8">
            <div className="flex justify-between">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${index <= currentStep ? 'bg-green-600 text-white' : 'bg-gray-300'}`}>
                    {index + 1}
                  </div>
                  <p className={`ml-2 ${index <= currentStep ? 'text-green-600' : 'text-gray-500'}`}>{step}</p>
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {currentStep === 0 && (
                <div>
                  <label htmlFor="date" className="block text-lg font-inter mb-2">Select a date:</label>
                  <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} className="w-full p-2 border rounded-md" />
                </div>
              )}
              {currentStep === 1 && (
                <div>
                  <label htmlFor="time" className="block text-lg font-inter mb-2">Select a time:</label>
                  <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} className="w-full p-2 border rounded-md" />
                </div>
              )}
              {currentStep === 2 && (
                <div>
                  <label htmlFor="name" className="block text-lg font-inter mb-2">Your Name:</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded-md mb-4" />
                  <label htmlFor="email" className="block text-lg font-inter mb-2">Your Email:</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-2 border rounded-md" />
                </div>
              )}
              {currentStep === 3 && (
                <div className="text-center">
                  <h2 className="text-2xl font-bold mb-4 font-alegreya-sans">Booking Summary</h2>
                  <p className="font-inter"><strong>Date:</strong> {formData.date}</p>
                  <p className="font-inter"><strong>Time:</strong> {formData.time}</p>
                  <p className="font-inter"><strong>Name:</strong> {formData.name}</p>
                  <p className="font-inter"><strong>Email:</strong> {formData.email}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-between">
            <button onClick={handlePrev} disabled={currentStep === 0} className="bg-gray-400 text-white px-6 py-2 rounded-md disabled:opacity-50">
              Back
            </button>
            <button onClick={handleNext} className="bg-green-600 text-white px-6 py-2 rounded-md">
              {currentStep === steps.length - 1 ? 'Confirm Booking' : 'Next'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookAppointmentPage;
