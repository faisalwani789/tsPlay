export class todoService{
    public todos=['play cricket']
    public getTodos=()=>{
        return this.todos
    };
    addTodo=(todo:string):void=>{
        this.todos.push(todo)
    }
}