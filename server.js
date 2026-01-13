const express = require('express');
require('dotenv').config();
const app = express();
const connectDB = require('./config/db');
connectDB();

app.use(express.json());

const productRoutes = require('./Routes/productRoutes');
const orderRoutes = require('./Routes/orderRoutes');

app.use("/product", productRoutes);
app.use("/order", orderRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(` DalabShop server started on port ${PORT}`);
});