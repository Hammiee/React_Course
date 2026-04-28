import {useSortable} from '@dnd-kit/sortable'
import {CSS} from '@dnd-kit/utilities'
import './TaskTile.css'

export type Task = {
    id: string;
    title: string;
    text: string;
    done: boolean;
}

type TaskTileProps = {
    task: Task
    toggleTask: (id: string) => void
    deleteTask: (id: string) => void
    //moveUp: (id: string) => void
    //moveDown: (id: string) => void
}

function TaskTile({task, toggleTask, deleteTask}: TaskTileProps){
//function TaskTile({task, toggleTask, deleteTask, moveUp, moveDown}: TaskTileProps){
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition
    } = useSortable({ id: task.id })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition
    }

    return(
        <div 
            ref={setNodeRef}
            style={style}
            className={`tile ${task.done ? "completed" : "todo"}`}
        >

            <div className="dragHandle" {...attributes} {...listeners}>
                ☰
            </div>

            <h2>{task.title}</h2>
            <p>{task.text}</p>

            <div className="buttons">
                <button onClick = {() => toggleTask(task.id)}>
                    {task.done ? "Undo" : "Complete"}
                </button>

                <button onClick={() => deleteTask(task.id)}>
                    Delete
                </button>

                {/* <button onClick={() => moveUp(task.id)}>⬆</button>
                <button onClick={() => moveDown(task.id)}>⬇</button> */}
            </div>
        </div>
    );
}

export default TaskTile;