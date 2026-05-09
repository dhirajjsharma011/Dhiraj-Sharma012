require('dotenv').config();
const express = require('express');
const app = express();

const cors = require('cors');
const MongoDb = require('./config/db');

const RoutesApi = require('./routes/authRoutes');
const foodRoutes = require('./routes/foodRoutes');
const OrderRoute = require('./routes/OrderRoute')

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));
 
app.use('/api', RoutesApi);
app.use('/api', foodRoutes);
app.use('/api/', OrderRoute);

(async () => {
  try {
    await MongoDb();

    const port = process.env.PORT || 5533;
    app.listen(port, () => {
      console.log("MongoDB connected successfully");
      console.log("Server is running on port", port);
    });

  } catch (error) {
    console.error("Failed to start server:", error);
  }
})();