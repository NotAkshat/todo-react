import Todoinput from "./components/Todoinput"
import TodoLIst from "./components/TodoLIst"
import {useState} from 'react';

function App() {
  let [todos, setTodos] = useState([ ]);

  function addTodo(newTodo) {
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
  }

  function deleteTodo(todoIndex) {
    const updatedTodos = todos.filter((todo, index) => index !== todoIndex);
    setTodos(updatedTodos);
  }

  function editTodo(todoIndex, newTodo) {
    const updatedTodos = todos.map((todo, index) => {
      if (index === todoIndex) {
        return newTodo;
      }
      return todo;
    });
    setTodos(updatedTodos);
  } 

  return (
    <main>
      <Todoinput addTodo={addTodo} />
      <TodoLIst
        todos={todos}
        deleteTodo={deleteTodo}
        editTodo={editTodo}
      />
    </main>
  )
}

export default App
