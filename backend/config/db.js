// import mongoose from "mongoose";


// const connectDB = async()=>{
//     try {
//         const conn = await mongoose.connect(process.env.MONGO_URI)
//         console.log(`MongoDB Connected successfully:${conn.Connection.host}`);
//     } catch (error) {
//         console.error(`connection failed:${error.message}`);
//         process.exit(1);
//     }
// }

// export default connectDB;

// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(process.env.MONGO_URI);

//     console.log("MongoDB Connected:", conn.connection.host);
//   } catch (error) {
//     console.error("Connection failed:", error.message);
//     process.exit(1);
//   }
// };

// export default connectDB;



import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI).then((data)=>{console.log("mongodb connected successfully",data.connection.host)})

    // console.log("Connected");
  } catch (err) {
    console.log(err);
  }
};

export default connectDB;