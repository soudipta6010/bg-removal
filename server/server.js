import "dotenv/config"
import dns from "node:dns/promises";

import express from "express"
import cors from "cors"
import connectDB from "./configs/mongodb.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

//App Config
const PORT = process.env.PORT || 4000;
const app = express()
await connectDB();

//Initialize Middlewares
app.use(express.json())
app.use(cors())

//API Routes
app.get("/", (req, res) => res.send("API Working"))

app.listen(PORT, ()=> console.log("Server running on port "+PORT))

//1.50 min