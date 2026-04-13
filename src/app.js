import express from "express";
import morgan from "morgan";

import usersRoutes from "./routes/users.routes.js";
import sessionsRoutes from "./routes/sessions.routes.js";
import indexRoutes from "./routes/index.routes.js";

const app = express();

// Middlewares
app.use(morgan("dev"));
app.use(express.json());

// Routes
app.use("/", indexRoutes);
app.use("/api", usersRoutes);
app.use("/api", sessionsRoutes);

app.use((req, res, next) => {
  res.status(404).json({ message: "Not found" });
});

export default app;
