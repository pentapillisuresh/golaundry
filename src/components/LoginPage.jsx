import { useState } from 'react';

function LoginPage({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState('');
  const [password, setPassword] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const roles = [
    { value: 'admin', label: 'Admin' },
    { value: 'store_manager', label: 'Store Manager' },
    { value: 'factory', label: 'Factory' },
    { value: 'accounts', label: 'Accounts' },
    { value: 'commercial', label: 'Commercial' }
  ];

  const handleSignIn = () => {
    if (selectedRole && password) {
      onLogin(selectedRole);
    }
  };

  const handleQuickAdminLogin = () => {
    onLogin('admin');
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-1/2 bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full"></div>
        <div className="absolute bottom-1/3 right-20 w-20 h-20 bg-white/10 rounded-full"></div>

        <div className="text-center text-white z-10">
          <h1 className="text-7xl font-bold mb-2">GO</h1>
          <h2 className="text-4xl font-semibold mb-2">LAUNDRY</h2>
          <h3 className="text-2xl font-light mb-6">SOFTWARE</h3>
          <p className="text-lg max-w-md mx-auto">
            Complete laundry management solution for modern businesses
          </p>
        </div>
      </div>

      <div className="w-1/2 bg-white flex items-center justify-center px-12">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Select your role and sign in to continue</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select User Role
              </label>
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="w-full px-4 py-3 text-left bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <span className={selectedRole ? 'text-gray-900' : 'text-gray-400'}>
                    {selectedRole ? roles.find(r => r.value === selectedRole)?.label : 'Choose your role...'}
                  </span>
                </button>

                {showDropdown && (
                  <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                    {roles.map(role => (
                      <button
                        key={role.value}
                        onClick={() => {
                          setSelectedRole(role.value);
                          setShowDropdown(false);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition-colors"
                      >
                        {role.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleSignIn()}
              />
            </div>

            <button
              onClick={handleSignIn}
              className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all transform hover:scale-[1.02]"
            >
              Sign In
            </button>

            <button
              onClick={handleQuickAdminLogin}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all"
            >
              Quick Admin Login (Test)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
