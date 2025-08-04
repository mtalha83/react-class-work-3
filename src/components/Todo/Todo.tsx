import "./Todo.css"

import { useState, type ChangeEvent, type FormEvent } from "react";

const Todo = () =>{

    const [todos, setTodos] = useState([
        "Go to Gym",
        "To finish Assignment",
        "Purchase Groceries",
        "Repair Bike"
    ])

    const [newTask, setNewTask] = useState("")
    const handleNewTask = (e: ChangeEvent<HTMLInputElement>) => {
        setNewTask(e.target.value)
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>  ) =>{
        e.preventDefault()

        if(!newTask.trim()){
            alert("input cannot be empty")
            return
        }

        setTodos([newTask, ...todos])
        setNewTask("")

    }

    const handleDeleteTodo = (text: string) =>{
        const delTodo = todos.filter((todo)=> todo !== text)

        setTodos(delTodo)

        if(delTodo.length === 0){
            alert("you deleted your last available Todo")
            return
        }
    }

return (
    <div>
        <form action="" className="todo-form" onSubmit={handleSubmit}>
        <label htmlFor="todo">What you want to do</label>
        <input 
        onChange={handleNewTask}
        type="text"
        id="todo" 
        placeholder="type your todo"/>
        <button type="submit">Add</button>

        </form>

        <ul className="todo-list">
            {todos.map((todo) => (

           <li key={todo}>{todo} <button onClick={()=>handleDeleteTodo(todo)} type="submit">Delete</button></li>
           )) }
        </ul>



    </div>
)

}

export default Todo