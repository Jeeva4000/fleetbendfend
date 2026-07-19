import mongoose from 'mongoose';
const vehicleSchema = mongoose.Schema(
{
vehicleNumber: { type: String, required: true, unique: true }, // வண்டி எண்
// தனித்துவமாக இருக்க வ/óண்டும்
driverName: { type: String, required: true },
status: { type: String, required: true, default: 'Active' }, // Active, Maintenance,

fuelLevel: { type: Number, required: true, default: 100 },
latitude: { type: Number, required: true }, // GPS .லா/கஷன் அட்ச/ர0க
longitude: { type: Number, required: true } // GPS .லா/கஷன் தீர்க்க/ர0க
},
{ timestamps: true }
);
const Vehicle = mongoose.model('Vehicle', vehicleSchema);
export default Vehicle;