// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem('userInfo'));
//   const [vehicles, setVehicles] = useState([]);
//   const [selectedVehicle, setSelectedVehicle] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // புதிய வாகனத்தை சேர்க்கும் ஸ்டேட்ஸ்
//   const [vehicleNumber, setVehicleNumber] = useState('');
//   const [driverName, setDriverName] = useState('');
//   const [lat, setLat] = useState('13.0827'); // சென்னை Latitude
//   const [lng, setLng] = useState('80.2707'); // சென்னை Longitude

//   const fetchVehicles = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/vehicles');
//       setVehicles(res.data);
//       if (res.data.length > 0 && !selectedVehicle) {
//         setSelectedVehicle(res.data[0]);
//       }
//       setLoading(false);
//     } catch (err) {
//       console.error("தரவுகளை எடுப்பதில் பிழை", err);
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (!userInfo) navigate('/login');
//     else fetchVehicles();
//   }, []);

//   const handleAddVehicle = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post('http://localhost:5000/api/vehicles', {
//         vehicleNumber,
//         driverName,
//         latitude: parseFloat(lat),
//         longitude: parseFloat(lng),
//         fuelLevel: Math.floor(Math.random() * 40) + 60
//       });
//       alert('வாகனம் வெற்றிகரமாக சேர்க்கப்பட்டது!');
//       setVehicleNumber('');
//       setDriverName('');
//       fetchVehicles(); // பட்டியலை புதுப்பிக்கிறோம்
//     } catch (err) {
//       alert('வாகனம் சேர்ப்பதில் தோல்வி');
//     }
//   };

//   const simulateLiveMovement = () => {
//     if (!selectedVehicle) return;
//     const offsetLat = (Math.random() - 0.5) * 0.01;
//     const offsetLng = (Math.random() - 0.5) * 0.01;
//     setSelectedVehicle(prev => ({
//       ...prev,
//       latitude: (parseFloat(prev.latitude) + offsetLat).toFixed(4),
//       longitude: (parseFloat(prev.longitude) + offsetLng).toFixed(4),
//     }));
//   };

//   if (loading) return <div className="text-center p-10 font-bold">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-gray-900 text-gray-100 p-4">

//       <div className="flex justify-between bg-gray-800 p-4 rounded mb-6 border border-gray-700">
//         <h1 className="text-lg font-bold text-blue-400">FLEET TRACKING SYSTEM</h1>
//         <button
//           onClick={() => { localStorage.removeItem('userInfo'); navigate('/login'); }}
//           className="bg-red-600 px-3 py-1 rounded"
//         >
//           Logout
//         </button>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
//         <div className="space-y-4">
//           {/* வாகனம் சேர்க்கும் ஃபார்ம் */}
//           <div className="bg-gray-800 p-4 rounded border border-gray-700">
//             <h3 className="text-sm font-bold text-blue-400 mb-2">Add Vehicle</h3>
//             <form onSubmit={handleAddVehicle} className="space-y-2 text-xs text-gray-900">
//               <input
//                 type="text"
//                 placeholder="Vehicle No"
//                 value={vehicleNumber}
//                 onChange={(e) => setVehicleNumber(e.target.value)}
//                 required
//                 className="w-full p-2 bg-gray-100 rounded"
//               />
//               <input
//                 type="text"
//                 placeholder="Driver Name"
//                 value={driverName}
//                 onChange={(e) => setDriverName(e.target.value)}
//                 required
//                 className="w-full p-2 bg-gray-100 rounded"
//               />
//               <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded font-bold">
//                 Save
//               </button>
//             </form>
//           </div>

//           <div className="bg-gray-800 p-4 rounded border border-gray-700">
//             <h3 className="text-sm font-bold text-emerald-400 mb-2">
//               Active Fleet ({vehicles.length})
//             </h3>
//             <div className="space-y-2 max-h-48 overflow-y-auto">
//               {vehicles.map(v => (
//                 <div
//                   key={v._id}
//                   onClick={() => setSelectedVehicle(v)}
//                   className={`p-2 rounded cursor-pointer text-xs ${selectedVehicle?._id === v._id ? 'bg-blue-600' : 'bg-gray-700'}`}
//                 >
//                   <p className="font-bold">{v.vehicleNumber} ({v.status})</p>
//                   <p className="text-gray-400">Driver: {v.driverName}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         <div className="lg:col-span-3 space-y-4">
//           {selectedVehicle && (
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-gray-800 p-3 rounded border border-gray-700 text-xs">
//               <div>
//                 <p className="text-gray-400">Vehicle</p>
//                 <p className="font-bold text-blue-300">{selectedVehicle.vehicleNumber}</p>
//               </div>
//               <div>
//                 <p className="text-gray-400">Driver</p>
//                 <p className="font-bold">{selectedVehicle.driverName}</p>
//               </div>
//               <div>
//                 <p className="text-gray-400">Fuel</p>
//                 <p className="font-bold text-yellow-400">{selectedVehicle.fuelLevel}%</p>
//               </div>
//               <div>
//                 <p className="text-gray-400">GPS Lat/Lng</p>
//                 <p className="font-mono text-emerald-400">
//                   {selectedVehicle.latitude}, {selectedVehicle.longitude}
//                 </p>
//               </div>
//             </div>
//           )}

//           <div className="bg-gray-800 h-64 rounded border border-gray-700 flex flex-col justify-between p-3 relative">
//             <div className="flex justify-between items-center bg-gray-700 p-2 rounded text-xs">
//               <span className="font-bold text-red-400 animate-pulse">● LIVE TRACKING RADAR</span>
//               <button
//                 onClick={simulateLiveMovement}
//                 className="bg-emerald-600 px-2 py-1 rounded font-bold"
//               >
//                 Simulate GPS Move
//               </button>
//             </div>
//             {selectedVehicle ? (
//               <div className="text-center my-auto">
//                 <div className="text-4xl mb-1"></div>
//                 <div className="bg-gray-900 px-3 py-1.5 rounded inline-block text-xs border border-gray-700">
//                   <p className="font-bold text-blue-400">{selectedVehicle.vehicleNumber}</p>
//                   <p className="text-gray-400 font-mono">
//                     Lat: {selectedVehicle.latitude} / Lng: {selectedVehicle.longitude}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <p className="text-center my-auto text-gray-500 text-xs">
//                 Select a vehicle to start real-time tracking.
//               </p>
//             )}
//             <div className="text-[10px] text-gray-500">
//               * Production-ல் உண்மையான கூகுள் மேப்ஸ் அல்லது Leaflet.js-ஐ இங்கிருக்கும் Lat/Lng கொண்டு இணைக்கலாம்.
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// ---- 1) Leaflet default marker icon fix (file top-ல், imports கீழே) ----
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// ---- 2) MapFlyTo helper component (Dashboard function-க்கு வெளியே, மேலே) ----
function MapFlyTo({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], map.getZoom(), {
      animate: true,
      duration: 1.2,
    });
  }, [lat, lng]);
  return null;
}

// ---- 3) Main Dashboard component ----
export default function Dashboard() {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  const [vehicleNumber, setVehicleNumber] = useState('');
  const [driverName, setDriverName] = useState('');
  const [lat, setLat] = useState('13.0827');
  const [lng, setLng] = useState('80.2707');

  const fetchVehicles = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/vehicles');
      setVehicles(res.data);
      if (res.data.length > 0 && !selectedVehicle) {
        setSelectedVehicle(res.data[0]);
      }
      setLoading(false);
    } catch (err) {
      console.error("தரவுகளை எடுப்பதில் பிழை", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!userInfo) navigate('/login');
    else fetchVehicles();
  }, []);

  const handleAddVehicle = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/vehicles', {
        vehicleNumber,
        driverName,
        latitude: parseFloat(lat),
        longitude: parseFloat(lng),
        fuelLevel: Math.floor(Math.random() * 40) + 60
      });
      alert('வாகனம் வெற்றிகரமாக சேர்க்கப்பட்டது!');
      setVehicleNumber('');
      setDriverName('');
      fetchVehicles();
    } catch (err) {
      alert('வாகனம் சேர்ப்பதில் தோல்வி');
    }
  };

  const simulateLiveMovement = () => {
    if (!selectedVehicle) return;
    const offsetLat = (Math.random() - 0.5) * 0.01;
    const offsetLng = (Math.random() - 0.5) * 0.01;
    setSelectedVehicle(prev => ({
      ...prev,
      latitude: (parseFloat(prev.latitude) + offsetLat).toFixed(4),
      longitude: (parseFloat(prev.longitude) + offsetLng).toFixed(4),
    }));
  };

  if (loading) return <div className="text-center p-10 font-bold">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4">

      <div className="flex justify-between bg-gray-800 p-4 rounded mb-6 border border-gray-700">
        <h1 className="text-lg font-bold text-blue-400">FLEET TRACKING SYSTEM</h1>
        <button
          onClick={() => { localStorage.removeItem('userInfo'); navigate('/login'); }}
          className="bg-red-600 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="space-y-4">
          <div className="bg-gray-800 p-4 rounded border border-gray-700">
            <h3 className="text-sm font-bold text-blue-400 mb-2">Add Vehicle</h3>
            <form onSubmit={handleAddVehicle} className="space-y-2 text-xs text-gray-900">
              <input
                type="text"
                placeholder="Vehicle No"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                required
                className="w-full p-2 bg-gray-100 rounded"
              />
              <input
                type="text"
                placeholder="Driver Name"
                value={driverName}
                onChange={(e) => setDriverName(e.target.value)}
                required
                className="w-full p-2 bg-gray-100 rounded"
              />
              <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded font-bold">
                Save
              </button>
            </form>
          </div>

          <div className="bg-gray-800 p-4 rounded border border-gray-700">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">
              Active Fleet ({vehicles.length})
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {vehicles.map(v => (
                <div
                  key={v._id}
                  onClick={() => setSelectedVehicle(v)}
                  className={`p-2 rounded cursor-pointer text-xs ${selectedVehicle?._id === v._id ? 'bg-blue-600' : 'bg-gray-700'}`}
                >
                  <p className="font-bold">{v.vehicleNumber} ({v.status})</p>
                  <p className="text-gray-400">Driver: {v.driverName}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-4">
          {selectedVehicle && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-gray-800 p-3 rounded border border-gray-700 text-xs">
              <div>
                <p className="text-gray-400">Vehicle</p>
                <p className="font-bold text-blue-300">{selectedVehicle.vehicleNumber}</p>
              </div>
              <div>
                <p className="text-gray-400">Driver</p>
                <p className="font-bold">{selectedVehicle.driverName}</p>
              </div>
              <div>
                <p className="text-gray-400">Fuel</p>
                <p className="font-bold text-yellow-400">{selectedVehicle.fuelLevel}%</p>
              </div>
              <div>
                <p className="text-gray-400">GPS Lat/Lng</p>
                <p className="font-mono text-emerald-400">
                  {selectedVehicle.latitude}, {selectedVehicle.longitude}
                </p>
              </div>
            </div>
          )}

          {/* ---- 4) Map section — idhu than andha "enga potanum" nu kேட்ட part ---- */}
          <div className="bg-gray-800 rounded border border-gray-700 p-3">
            <div className="flex justify-between items-center bg-gray-700 p-2 rounded text-xs mb-3">
              <span className="font-bold text-red-400 animate-pulse">● LIVE TRACKING RADAR</span>
              <button
                onClick={simulateLiveMovement}
                className="bg-emerald-600 px-2 py-1 rounded font-bold"
              >
                Simulate GPS Move
              </button>
            </div>

            {selectedVehicle ? (
              <div className="rounded overflow-hidden" style={{ height: '400px' }}>
                <MapContainer
                  center={[
                    parseFloat(selectedVehicle.latitude),
                    parseFloat(selectedVehicle.longitude),
                  ]}
                  zoom={14}
                  style={{ height: '100%', width: '100%' }}
                  key={selectedVehicle._id}
                >
                  <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  <MapFlyTo
                    lat={parseFloat(selectedVehicle.latitude)}
                    lng={parseFloat(selectedVehicle.longitude)}
                  />

                  <Marker
                    position={[
                      parseFloat(selectedVehicle.latitude),
                      parseFloat(selectedVehicle.longitude),
                    ]}
                  >
                    <Popup>
                      <b>{selectedVehicle.vehicleNumber}</b>
                      <br />
                      Driver: {selectedVehicle.driverName}
                      <br />
                      Fuel: {selectedVehicle.fuelLevel}%
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>
            ) : (
              <p className="text-center py-20 text-gray-500 text-xs">
                Select a vehicle to start real-time tracking.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}