require('dotenv').config();
const express = require('express')
const app = express();
const connectDB = require("./db/connectDB");

const  authPaths  = require("./routes/authRoutes");
const adminPaths = require("./routes/adminRoutes");
const moviePaths = require("./routes/movieRoutes");
const subscriptionsPaths = require("./routes/subscriptionsRoutes");
const chartsRoutes = require("./routes/chartsRoutes");
const port = process.env.PORT || 3001;

//middleware
app.use(express.json())

//routes
app.use("/api/user", authPaths);
app.use("/api/user/admin", adminPaths);
app.use("/api/user/movies", moviePaths);
app.use("/api/user", subscriptionsPaths);
app.use("/api/charts", chartsRoutes);

const start = async () => {
    try{
        //connect DB
        await connectDB(process.env.DATABASE_URI);

        app.listen(port, () => {
            console.log(`Server is listening on port ${port}...`);
        });
    }
    catch(err){
        console.log(err);
    }
}

start();