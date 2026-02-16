import { Router,Request,Response } from "express";
import { todoController } from "../controllers/todo.controller.js";
import { todoService } from "../services/todo.service.js";
export class TodoRoutes{
    public router:Router;
    private todoController:todoController;
    private todoService:todoService;
    constructor(){
            this.router=Router()
            this.todoService= new todoService()
            this.todoController= new todoController(this.todoService)
            this.initializeRoutes()
    };
    private initializeRoutes(){
        this.router.get('/',this.todoController.getTodos)
        this.router.get('/:id',this.todoController.getTodo)
        this.router.post('/',this.todoController.addTodo)
        this.router.patch('/',this.todoController.updateTodo)
        this.router.delete('/',this.todoController.deleteTodo)
    }
    
}

