// import express from "express"
// import dotenv from "dotenv"
// import { connectDatabase } from "./config/dbConnect.js"
// import ErrorMiddleware from "./middlewares/errors.js"

// import cookieParser from "cookie-parser"
// const app = express()


// import productRoutes from "./routes/product.js"
// import userRoutes from "./routes/user.js"

// import authRoutes from "./routes/authrouter.js"

// dotenv.config({path:"config/config.env"})



// connectDatabase()

// app.use(express.json())

// app.use(cookieParser()) 
// app.use("/api/v1",productRoutes)
// app.use("/api/v1",userRoutes)
// app.use("/api/v1",authRoutes)

// app.use(ErrorMiddleware)


// app.listen(process.env.PORT,()=>{
//     console.log(`PORT DINLENİLİR: ${process.env.PORT} ve ${process.env.NODE_ENV}`)
// })
   


//   ?odenis 


import express from "express";
import dotenv from "dotenv";
import { connectDatabase } from "./config/dbConnect.js";
import ErrorMiddleware from "./middlewares/errors.js";
import cookieParser from "cookie-parser";

import productRoutes from "./routes/product.js";
import userRoutes from "./routes/user.js";
import authRoutes from "./routes/authrouter.js";
import Stripe from "stripe";

dotenv.config({ path: "config/config.env" });

const app = express();
connectDatabase();

app.use(express.json());
app.use(cookieParser());

// Mövcud API routelar
app.use("/api/v1", productRoutes);
app.use("/api/v1", userRoutes);
app.use("/api/v1", authRoutes);

// === Stripe Ödəniş Endpoint ===
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.post("/api/v1/create-payment-intent", async (req, res) => {
  try {
    const { amount } = req.body; // Frontend-dən göndərilən ümumi məbləğ

    const paymentIntent = await stripe.paymentIntents.create({
      amount, // cent cinsindən
      currency: "usd", // və ya AZN
      payment_method_types: ["card"],
    });

    res.status(200).json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Error middleware
app.use(ErrorMiddleware);

app.listen(process.env.PORT, () => {
  console.log(`PORT DINLENİLİR: ${process.env.PORT} ve ${process.env.NODE_ENV}`);
});
