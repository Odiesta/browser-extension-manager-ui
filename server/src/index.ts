import express, { Application, Request, Response } from "express";
import extensionsRouter from "./routes/extensions";
import cors from "cors";
import path from "path";

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true,
  }),
);

// Add JSON middleware to parse request bodies
app.use(express.json());

// Serve static files from the assets directory
app.use(express.static(path.join(__dirname, "assets")));

app.use("/api/extensions", extensionsRouter);

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
