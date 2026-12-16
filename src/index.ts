import path from "path";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnection } from "./database/config";
import authRoutes from "./routes/auth";
import eventRoutes from "./routes/events";

dotenv.config();

// create express server
const app = express();

// database
dbConnection();

// cors
app.use(cors({ origin: true }));

// public directory
app.use(express.static("public"));

// body reading and parsing
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);

// this is needed because express tries to resolve the browser url itself
// any route not defined above serves the static content
app.use("*", (req, res) => {
  // __dirname is dist/ once compiled, public/ lives in the project root
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// listen for requests
app.listen(process.env.PORT, () => {
  console.log(`servidor corriendo en puerto ${process.env.PORT}`);
});
