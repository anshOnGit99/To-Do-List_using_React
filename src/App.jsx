import { useState, useEffect } from "react"
import TodoInput from "./components/TodoInput"
import TodoList from "./components/TodoList"

function App() {
  // let todos=[
  //   'go to the gym',
  //   'Eat more fruits and veggies'
  // ]

  //npm run dev ---command to run thre project 

  const [todos,setTodos]=useState([])
  const [todoValue, setTodoValue]=useState('')

  function persistData(newList){
    localStorage.setItem('todos',JSON.stringify({todos: newList}))
  }

  function handleAddTodos(newTodo){
    const newTodoList=[...todos,newTodo]
    persistData(newTodoList)
    setTodos(newTodoList)
  }

  function handleDeleteTodo(index){
    const newTodoList= todos.filter((todo,todoIndex)=>{
      return todoIndex !==index
    })
    persistData(newTodoList)
    setTodos(newTodoList)
  }

  function handleEditToDo(index){
    const valueToBeEdited= todos[index]
    setTodoValue(valueToBeEdited)
    handleDeleteTodo(index)
  }

  useEffect(()=>{
    if(!localStorage){
      return 
    }

    let localToDos=localStorage.getItem('todos')
    if(!localToDos){
      return
    }

    localToDos=JSON.parse(localToDos).todos
    setTodos(localToDos)
  },[])

  return (
    <>
      <TodoInput todoValue={todoValue} setTodoValue={setTodoValue} handleAddTodos={handleAddTodos} />
      <TodoList handleEditToDo={handleEditToDo} handleDeleteTodo={handleDeleteTodo} todos={todos} />
    </>
  )
}

export default App
