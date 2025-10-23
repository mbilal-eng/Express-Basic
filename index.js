import express from "express";
import { userRouter } from "./controller/routes/userRoute";

const app = express();

// Middleware
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "The server is running",
  });
});

// routes
app.use("/api/v1/user", userRouter);

// connectDB();

const PORT = 3000;
app.listen(PORT, () => {
  console.log("The app is running on port: 3000");
});
