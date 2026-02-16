interface todo{
    id:number;
    todo:string;
}
export class todoService{
    public todos:todo[]=[]
    public getTodos=()=>{
        return this.todos
    };
    getTodo=(id:number)=>{
        const todo=this.todos.find((x)=>x.id=id)
        return todo
    }
    addTodo=(todo:todo):void=>{
        this.todos.push(todo)
    };
    updateTodo=(id:number,value:string):string =>{
        const todo= this.todos.find((x)=>x.id=id)
        if(todo){
             todo.todo=value
             return 'todo updated'
        }
        else {
            return " not found"
        }
       
    };
    deleteTodo=(id:number)=>{
          const i= this.todos.findIndex((x)=>x.id=id)
        //   this.todos.filter((x)=>x.id !==id)
          this.todos.splice(i,1)
          return this.todos
    }
}