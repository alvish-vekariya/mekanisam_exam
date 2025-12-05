import { Response } from "express";
import { Books } from "../models";
import { where } from "sequelize";

export async function createBookService(data: any){
    try{
        const book  = await Books.create({data});
        return {
            message: 'book created!',
            data: book
        }
    }catch(err: any){
        throw new Error(err.message);
    }
}
export async function getBookService(bookId: string){
    try{
        const book = await Books.findByPk(bookId);
        return {
            data: book
        }
    }catch(err: any){
        throw new Error(err.message);
    }
}
export async function updateBookService(bookId: string, data: any){
    try{
        await Books.update(data, {
            where: {id: bookId}
        });
        return {
            message: 'book updated successfully!!'
        }
    }catch(err: any){
        throw new Error(err.message);
    }
}
export async function deleteBookService(bookId: string){
    try{
        await Books.destroy({
            where: {
                id: bookId
            }
        });
        return {
            message: 'book deleted successfully!!'
        }
    }catch(err: any){
        throw new Error(err.message);
    }
}