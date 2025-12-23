import React from 'react'
import {useState} from 'react';

export default function Todoinput(props) {
  const {addTodo} = props;
  const [todoValue, setTodoValue] = useState('');
  return (
    <header>
        <input placeholder='Enter todo...' value={todoValue} onChange={(e) => setTodoValue(e.target.value)} />
        <button onClick={() => {
          addTodo(todoValue);
          setTodoValue('');
        }}>Add</button>
    </header>
  )
}
