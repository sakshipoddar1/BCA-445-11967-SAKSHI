// src/index.ts
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { stripeWebhookHandler } from "./controllers/webhook.controller.js";

import { errorHandler, notFoundHandler } from "./middleware/errorMiddleware.js";

// Routes
import storeRoutes from "./routes/storeRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// 1. Global Middleware
app.use(
  cors({
    origin: "http://localhost:3000", // fronted url
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.post(
  "/api/webhook/stripe",
  express.raw({ type: "application/json" }),
  stripeWebhookHandler,
);

app.use(express.json());

// 2. Mount Routes
app.use("/api/products", productRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api", categoryRoutes);
app.use("/api", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/users", userRoutes);

// 3. Error Handling (Must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// 4. Start Server
app.listen(PORT, () => {
  console.log(`
  🚀 Server is running!
  ---------------------
  URL: http://localhost:${PORT}
  DB:  Supabase Connected
  `);
});
