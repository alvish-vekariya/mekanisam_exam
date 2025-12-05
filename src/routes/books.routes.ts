import { Router } from "express";
import { createBook, deleteBook, getBook, updateBook } from "../controllers/books.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post('/create', authMiddleware, createBook);
router.put('/update', authMiddleware, updateBook);
router.delete('/delete', authMiddleware, deleteBook);
router.get('/get', authMiddleware, getBook);


export default router;