const express = require("express");
const connDb = require("./config/db");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

connDb();

app.listen(process.env.PORT,()=>{
    console.log(`Server running on port no ${process.env.PORT}`);
})

app.use("/api/auth",authRoutes);