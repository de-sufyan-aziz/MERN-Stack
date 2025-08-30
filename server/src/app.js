import express from 'express';
import userRoute from './routes/user.js';
import productRoute from './routes/products.js';
import orderRoute from './routes/order.js';
import paymentRoute from './routes/payment.js';
import dashboardRoute from './routes/stats.js'
import { errorMiddleware } from './middlewares/error.js';
import NodeCache from 'node-cache';
import { connectDB } from './utils/features.js';
import { config } from 'dotenv'
// import morgan from 'morgan'

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
// app.use(morgan);

config({
    path: './.env'
})

// Database connection
connectDB(process.env.MONGO_URL);

// NodeCache - for caching
export const myCache = new NodeCache();

// Routes
app.use('/api/v1/user', userRoute);
app.use('/api/v1/product', productRoute);
app.use('/api/v1/order', orderRoute);
app.use('/api/v1/payment', paymentRoute);
app.use('/api/v1/dashboard', dashboardRoute);


// Uploads
app.use('/uploads', express.static('uploads'));

// Error Middleware
app.use(errorMiddleware);

// Listen
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`server is running on post ${port}, http://localhost:${port}`)
})


