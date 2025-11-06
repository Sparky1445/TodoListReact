import Todo from "../Todo/Todo.jsx"
import TodoContext from "../../TodoContext/TodoContext.js"
import { useContext } from "react"

function TodoList() {

    const { list, setList } = useContext(TodoContext);

    function onFinished(isFinished, todo) {

        const updatedList = list.map(t => {
            if (t.id == todo.id) {
                todo.finished = isFinished;
            }

            return t;

        });
        setList(updatedList);

    }


    function onDelete(todo) {
        const updatedList = list.filter(t => t.id != todo.id);
        setList(updatedList);

    }


    return (
        <div>


            {(list.length > 0) && list.map(todo => <Todo
                key={todo.id + 2}
                isFinished={todo.finished}
                todoData={todo.todoData}
                id={todo.id}
                changedFinished={(isFinished, todo) => { onFinished(isFinished, todo) }}

                onDelete={onDelete(todo)}



                onEdit={(editText) => {
                    const updatedList = list.map(t => {
                        if (t.id == todo.id) {
                            todo.todoData = editText;
                        }
                        return t;
                    });
                    setList(updatedList);
                }}



            />)}


        </div>
    );
}

export default TodoList