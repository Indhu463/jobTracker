const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
connectDB();
const jobRoutes = require("./routes/jobRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/jobs", jobRoutes);

//basic test route
app.get("/", (req, res) => {
  res.send("Backend running succesfully");
});

//start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`server running at ${PORT}`);
});
