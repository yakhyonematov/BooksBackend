const express = require("express")
const connectDB = require("./config/db");
const bookRoutes = require("./routes/routesBooks")
const userRoutes = require("./routes/routesUsers")
const OTPRoutes = require('./routes/routesOTP')
require("dotenv").config();



const app = express();
const port = process.env.PORT || 5000

app.use(express.json());
connectDB();
app.use("/", bookRoutes)
app.use("/", userRoutes)
app.use("/", OTPRoutes)


app.listen(port, () => {
  console.log(`Server is running on ${port}`); })