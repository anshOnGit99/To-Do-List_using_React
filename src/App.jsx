import { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [todoValue, setTodoValue] = useState('');

  function persistData(newList) {
    localStorage.setItem("todos", JSON.stringify({ todos: newList }));
  }

  function handleAddTodos(newTodo) {
    const trimmed = newTodo.trim();
    if (!trimmed) return; // prevent empty or whitespace todos

    const newList = [...todos, trimmed];
    setTodos(newList);
    persistData(newList);
  }

  function handleDeleteTodo(index) {
    const filtered = todos.filter((_, i) => i !== index);
    setTodos(filtered);
    persistData(filtered);
  }

  function handleEditToDo(index) {
    const value = todos[index];
    setTodoValue(value);
    handleDeleteTodo(index);
  }

  useEffect(() => {
    const localData = localStorage.getItem("todos");
    if (!localData) return;
    try {
      const parsed = JSON.parse(localData);
      if (parsed?.todos) setTodos(parsed.todos);
    } catch (e) {
      console.error("LocalStorage parse error", e);
    }
  }, []);

  return (
    <>
      <TodoInput
        todoValue={todoValue}
        setTodoValue={setTodoValue}
        handleAddTodos={handleAddTodos}
      />

      <TodoList
        todos={todos}
        handleEditToDo={handleEditToDo}
        handleDeleteTodo={handleDeleteTodo}
      />
    </>
  );
}

export default App;