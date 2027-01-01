import express from 'express'
import { getAllOrder, getOrder, deleteOrder, updateOrder, createOrder } from '../controllers/order.js';

const router = express.Router();

router.get("/", getAllOrder);

router.post("/", getOrder);

router.get("/:id", deleteOrder);

router.delete("/:id", updateOrder);

router.put("/:id", createOrder);

export default router;