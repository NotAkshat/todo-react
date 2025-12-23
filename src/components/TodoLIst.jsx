import React from 'react'
import TodoCard from './TodoCard.jsx'

export default function TodoLIst(props) {
  const {todos, deleteTodo, editTodo} = props;
  return (
    <div>
      {todos.map((todo, todoIndex) => {
        return (
          <TodoCard key={todoIndex} index={todoIndex} deleteTodo={deleteTodo} editTodo={editTodo}>
            <p>{todo}</p>
          </TodoCard>
          
        )
      })}
   </div>
  )
}
