import express, { Application } from "express";

import studentRoutes from "./routes/studentRoutes";
import { loggerMiddleware } from "./middleware/loggerMiddleware";
import { requestMiddleware} from "./middleware/requestMiddleware";

const app: Application = express();

// middleware
app.use(express.json());

// Custom middleware
app.use(loggerMiddleware);
app.use(requestMiddleware);
app.use("/api/students", studentRoutes);

// Welcome API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Express Playground API"
    });
});

app.get("/test", (req, res) => {
    res.status(200).json({
        message: "Test route working"
    });
});

export default app;