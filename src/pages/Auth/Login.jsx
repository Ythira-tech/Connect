import React from 'react';
import { AuthInput, AuthButton } from '../../components/Auth/AuthForm';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate successful login and redirect to dashboard
    console.log('Login successful! Redirecting to dashboard...');
    navigate('/dashboard'); // Redirect to dashboard
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-green-200 flex items-center justify-center p-4">
      {/* Background Decorations */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-green-300 rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-20 right-20 w-16 h-16 bg-emerald-400 rounded-full opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl">🌱</span>
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-600 text-lg">
            Sign in to your AgriSphere account
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-green-100 p-8 transform hover:shadow-3xl transition-all duration-500">
          <form onSubmit={handleSubmit} className="space-y-6">
            <AuthInput
              label="Email Address"
              type="email"
              name="email"
              placeholder="farmer@agrisphere.ng"
              icon="📧"
              required
            />

            <AuthInput
              label="Password"
              type="password"
              name="password"
              placeholder="Enter your password"
              icon="🔒"
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 text-green-500 border-gray-300 rounded focus:ring-green-500" />
                <span className="ml-2 text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-green-600 hover:text-green-700 font-semibold transition-colors">
                Forgot password?
              </a>
            </div>

            <AuthButton type="submit">
              Sign In to Your Farm 🚀
            </AuthButton>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              New to AgriSphere?{' '}
              <Link to="/signup" className="text-green-600 hover:text-green-700 font-semibold transition-colors">
                Create an account
              </Link>
            </p>
          </div>
        </div>

        {/* Demo Notice */}
        <div className="text-center bg-yellow-50 rounded-2xl p-4 border border-yellow-200">
          <p className="text-yellow-700 text-sm">
            <strong>Demo Mode:</strong> This is a frontend preview. Backend authentication will be added later.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;