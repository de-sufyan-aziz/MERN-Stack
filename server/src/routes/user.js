import express from 'express';
import { newUser, getAllUser, getUser, delUser } from '../controllers/user.js';
import { adminOnly } from '../middlewares/auth.js';

const app = express.Router();


// route - /api/v1/user/new
app.get("/", (req, res) => {
    res.send("API working /api/v1/user/new")
})

// route - /api/user/new
app.post("/new", newUser);

// route = /api/user/all
app.get("/all", adminOnly, getAllUser);

// route = /api/user/:id
app.route("/:id")
    .get(getUser)
    .delete(delUser)


export default app;