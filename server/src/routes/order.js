import express from 'express'
import { Router } from 'express'
import { myOrder, newOrder, allOrders, getSingleOrder, deleteOrder, proccessOrder, editOrder } from '../controllers/order.js'
import { adminOnly, isLogin } from '../middlewares/auth.js';

const app = express.Router();

// route - /api/v1/order/new
app.post('/new', isLogin, newOrder)

// route - /api/v1/order/myOrders
app.get('/myOrders', myOrder)

// route - /api/v1/order/all
app.get('/all', isLogin, allOrders)

// route - /api/v1/order/dynamic id
app.route('/:id')
    .get(getSingleOrder)
    .put(adminOnly, proccessOrder)
    .patch(editOrder)
    .delete(deleteOrder)

export default app;