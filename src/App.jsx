
import './App.css'
import TodoList from "./Components/TodoList/todoList.jsx"
import AddTodo from "./Components/AddTodo/AddTodo.jsx"
import { useState } from "react"
import TodoContext from "./TodoContext/TodoContext.js"


function App() {
  const [list, setList] = useState([
    { id: 1, todoData: "todo1", finished: false },
    { id: 2, todoData: "todo2", finished: false },
  ])

  return (
    <>
      <TodoContext.Provider value={{ list, setList }}>
        <AddTodo updateList={(todoText) => {
          if (todoText) {
            setList([...list, { id: (list.length + 1), todoData: todoText, finished: false }])
          }
          else {
            window.alert("Please add a valid todo");
          }
        }} />
        <TodoList />
      </TodoContext.Provider>
    </>
  )
}

export default App
