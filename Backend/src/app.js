import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";

const app = express();

/* ======================
   CORS (ONLY THIS IS ENOUGH)
====================== */
app.use(
  cors({
    origin: "http://localhost:3000", // 🔥 HARDCODE FOR DEV
    credentials: true,
  })
);

/* ======================
   MIDDLEWARES
====================== */
app.use(morgan("dev"));
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());
app.use(express.static("public"));

/* ======================
   ROUTES
====================== */
import { userrouter } from "./routes/user.register.route.js";
import { principalrouter } from "./routes/principal.register.route.js";

app.use("/api/user", userrouter);
app.use("/api/principal", principalrouter);

/* ======================
   BASE ROUTE
====================== */
app.get("/", (req, res) => {
  res.send("✅ Server is running fine — base route working");
});

export default app;
