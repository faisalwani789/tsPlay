import { Request,Response } from "express"
import { todoService } from "../services/todo.service.js"

export class todoController{
    private todoService:todoService;

    constructor( todoService:todoService){
        console.log('initialized')
        this.todoService=todoService
    };
    public getTodos=async(req:Request,res:Response)=>{
        try {
            const todos=this.todoService.getTodos()
            res.status(200).json({success:true,todos})
        } catch (error) {
            
        }
    };
     public getTodo=async(req:Request,res:Response)=>{
        try {
            const id = Number(req.params.id)
            const todo=this.todoService.getTodo(id)
            res.status(200).json({success:true,todo})
        } catch (error) {
            
        }
    }
    public updateTodo=(req:Request,res:Response)=>{
        const {id,newValue}=req.body
        const todos=this.todoService.updateTodo(id,newValue)
        res.status(200).json({success:true,todos})
    }
    public addTodo=(req:Request,res:Response)=>{
        try {
            const {todo}=req.body
            const todos=this.todoService.addTodo(todo)
            res.status(200).json({success:true,todo})
        } catch (error) {
            console.log(error)
        }
    }
    public deleteTodo=(req:Request,res:Response)=>{
         try {
            const {id}=req.body
            const todo=this.todoService.deleteTodo(id)
            res.status(200).json({success:true,todo})
        } catch (error) {
            console.log(error)
        }
    }
}