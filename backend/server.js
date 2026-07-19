// // import express from "express";
// // import dotenv from "dotenv";
// // import connectDB from "./config/db.js"
// // import cors from "cors";
// // // import connectDB from "./config/db.js";


// // // dotenv.config();
// // dotenv.config({path: "./config/config.env"})

// // console.log("before db")


// // connectDB();

// // const app =express();

// // app.use(cors());
// // app.use(express.json());


// // app.use('/api/auth', authRoutes);
// // app.use('/api/vehicles', vehicleRoutes);
// // app.get('/', (req, res) => {
// // res.send('Fleet Optimization API Running...');
// // });
// // // app.get('/',(req,res)=>{
// // //     res.send('fleet optimization api running....')
// // // })


// // const PORT=process.env.PORT || 3000;
// // app.listen(PORT,()=>console.log(`server running on localhost:${PORT}`))


// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import connectDB from "./config/db.js";
// import crypto from 'crypto';
// globalThis.crypto = crypto;

// import authRoutes from "./routes/authRoutes.js";
// import vehicleRoutes from "./routes/vehicleRoutes.js";

// dotenv.config({ path: "./config/config.env" });

// console.log("before db");

// connectDB();

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", authRoutes);
// app.use("/api/vehicles", vehicleRoutes);

// app.get("/", (req, res) => {
//   res.send("Fleet Optimization API Running...");
// });

// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//   console.log(`Server running on localhost:${PORT}`);
// });

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import crypto from 'crypto';
globalThis.crypto = crypto;

import authRoutes from "./routes/authRoutes.js";
import vehicleRoutes from "./routes/vehicleRoutes.js";

dotenv.config({ path: "./config/config.env" });

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/vehicles", vehicleRoutes);

app.get("/", (req, res) => {
  res.send("Fleet Optimization API Running...");
});

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on localhost:${PORT}`);
  });
}

export default app;