import React from "react";

export default function TodoCard(props) {
  const { children, handleDeleteTodo, index, handleEditToDo } = props;

  return (
    <li className="todoItem">
      {children}
      <div className="actionsContainer">
        <button onClick={() => handleEditToDo(index)} className="editBtn">
          <i className="fa-solid fa-pen-to-square"></i>
        </button>

        <button onClick={() => handleDeleteTodo(index)} className="deleteBtn">
          <i className="fa-solid fa-trash"></i>
        </button>
      </div>
    </li>
  );
}