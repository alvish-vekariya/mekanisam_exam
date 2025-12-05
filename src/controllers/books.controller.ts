import { Request, Response } from "express";
import { createBookService, deleteBookService, getBookService, updateBookService } from "../services/books.service";

export async function createBook(req: Request, res: Response){
    try{
        const response = await createBookService(req.body);
        return res.send(response);
    }catch(err: any){
        throw new Error(err.message);
    }
}
export async function getBook(req: Request, res: Response){
    try{
        const response = await getBookService((req.body as any).bookId);
        return res.send(response);
    }catch(err: any){
        throw new Error(err.message);
    }
}
export async function updateBook(req: Request, res: Response){
    try{
        const bookId = (req.body as any).bookId;
        const data = (req.body as any).data;
        const response = await updateBookService(bookId, data);
        res.send(response);
    }catch(err: any){
        throw new Error(err.message);
    }
}
export async function deleteBook(req: Request, res: Response){
    try{
        const bookId = (req.body as any).bookId;
        const response = await deleteBookService(bookId);
        res.send(response);
    }catch(err: any){
        throw new Error(err.message);
    }
}