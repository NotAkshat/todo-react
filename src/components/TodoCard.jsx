import React from 'react'

export default function TodoCard(props) {
  const {children,index, editTodo, deleteTodo} = props;
  return (
    
    <li className="todoItem">
      {children}

      <div className="actionsContainer">
        <button onClick={() => {editTodo(index)}} >
            <i className="fa-solid fa-pen-to-square edit"></i>
        </button>
        <button onClick={() => {deleteTodo(index)}} >
            <i className="fa-solid fa-trash delete"></i>
        </button>
      </div>
    </li>
  )
}
