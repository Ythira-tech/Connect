import React, { useState } from 'react';
import { AuthInput, AuthButton } from '../../components/Auth/AuthForm';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate(); // Add this

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate successful signup and redirect to dashboard
    console.log('Signup successful! Redirecting to dashboard...');
    navigate('/dashboard'); // Redirect to dashboard
  };


  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-green-200 flex items-center justify-center p-4">
      {/* Background Decorations */}
      <div className="absolute top-10 right-10 w-24 h-24 bg-green-300 rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-20 left-20 w-20 h-20 bg-emerald-400 rounded-full opacity-30 animate-float" style={{ animationDelay: '1.5s' }}></div>

      <div className="max-w-lg w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white text-3xl">🌱</span>
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Join AgriSphere
          </h2>
          <p className="text-gray-600 text-lg">
            Start your journey to smarter farming
          </p>
          
          {/* Progress Steps */}
          <div className="flex justify-center mt-6 mb-4">
            <div className="flex items-center">
              {[1, 2].map((stepNumber) => (
                <React.Fragment key={stepNumber}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step >= stepNumber 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {stepNumber}
                  </div>
                  {stepNumber < 2 && (
                    <div className={`w-12 h-1 mx-2 ${
                      step > stepNumber ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Signup Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-green-100 p-8 transform hover:shadow-3xl transition-all duration-500">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Basic Info */}
            {step === 1 && (
              <>
                <AuthInput
                  label="Full Name"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  icon="👤"
                  required
                />

                <AuthInput
                  label="Email Address"
                  type="email"
                  name="email"
                  placeholder="farmer@agrisphere.ng"
                  icon="📧"
                  required
                />

                <AuthInput
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  placeholder="+234 800 000 0000"
                  icon="📞"
                  required
                />

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105"
                  >
                    Next → Security
                  </button>
                </div>
              </>
            )}

            {/* Step 2: Security */}
            {step === 2 && (
              <>
                <AuthInput
                  label="Password"
                  type="password"
                  name="password"
                  placeholder="Create a strong password"
                  icon="🔒"
                  required
                />

                <AuthInput
                  label="Confirm Password"
                  type="password"
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  icon="✅"
                  required
                />

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-all duration-300"
                  >
                    ← Back
                  </button>
                  <AuthButton type="submit">
                    Create My Account 🎉
                  </AuthButton>
                </div>
              </>
            )}
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-green-600 hover:text-green-700 font-semibold transition-colors">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        {/* Demo Notice */}
        <div className="text-center bg-yellow-50 rounded-2xl p-4 border border-yellow-200">
          <p className="text-yellow-700 text-sm">
            <strong>Frontend Preview:</strong> Forms are functional but not connected to backend yet.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;