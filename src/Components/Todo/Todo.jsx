import { useState } from "react"

function Todo({ todoData, isFinished, changedFinished, onDelete, onEdit }) {
    const [finished, setFinished] = useState(isFinished);
    const [IsEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todoData);

    return (
        <div>
            <input type="checkbox" checked={finished} onChange={(e) => { setFinished(e.target.checked); changedFinished(e.target.checked); }} />
            {(IsEditing) ? <input type="text" value={editText} onChange={(e) => { setEditText(e.target.value); setFinished(false); }} /> : <span> {todoData}</span>}
            <button onClick={() => {
                setIsEditing(!IsEditing);
                onEdit(editText);

            }}>{(!IsEditing ? "Edit" : "Save")}</button>
            <button onClick={onDelete}>Delete</button>
        </div >
    )
}

export default Todo