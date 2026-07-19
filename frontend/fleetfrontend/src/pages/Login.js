// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// export default function Login() {
//   const navigate = useNavigate();
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);
//     try {
//       const res = await axios.post('http://localhost:5000/api/login', {
//         username,
//         password
//       });
//       localStorage.setItem('userInfo', JSON.stringify(res.data)); // தகவலை சேமிக்கிறோம்
//       navigate('/dashboard'); // டேஷ்போர்டுக்கு அனுப்புகிறோம்
//     } catch (err) {
//       setError(err.response?.data?.message || 'தவறான விபரங்கள்');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
//       <div className="bg-gray-800 p-6 rounded border border-gray-700 w-full max-w-sm">
//         <h1 className="text-lg font-bold text-blue-400 text-center mb-4">
//           FLEET TRACKING SYSTEM
//         </h1>
//         <h2 className="text-sm text-gray-400 text-center mb-6">Login</h2>

//         {error && (
//           <div className="bg-red-900 text-red-300 text-xs p-2 rounded mb-4 border border-red-700">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleLogin} className="space-y-3">
//           <input
//             type="text"
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             required
//             className="w-full p-2 bg-gray-100 rounded text-sm text-gray-900"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full p-2 bg-gray-100 rounded text-sm text-gray-900"
//           />
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 text-white p-2 rounded font-bold text-sm disabled:opacity-50"
//           >
//             {loading ? 'Logging in...' : 'Login'}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });
      localStorage.setItem('userInfo', JSON.stringify(res.data)); // தகவலை சேமிக்கிறோம்
      navigate('/dashboard'); // டேஷ்போர்டுக்கு அனுப்புகிறோம்
    } catch (err) {
      setError(err.response?.data?.message || 'தவறான விபரங்கள்');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 p-6 rounded border border-gray-700 w-full max-w-sm">
        <h1 className="text-lg font-bold text-blue-400 text-center mb-4">
          FLEET TRACKING SYSTEM
        </h1>
        <h2 className="text-sm text-gray-400 text-center mb-6">Login</h2>

        {error && (
          <div className="bg-red-900 text-red-300 text-xs p-2 rounded mb-4 border border-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-2 bg-gray-100 rounded text-sm text-gray-900"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-2 bg-gray-100 rounded text-sm text-gray-900"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-2 rounded font-bold text-sm disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-400">
          கணக்கு இல்லையா?{' '}
          <Link to="/register" className="text-blue-400">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}