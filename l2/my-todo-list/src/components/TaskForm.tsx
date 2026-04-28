import { useState, useRef } from 'react';
import './TaskForm.css'

type TaskFormProps = {
    addTask: (title: string, text: string) => void
}

function TaskForm({addTask}: TaskFormProps){
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null)

    function handleSubmit() {
        if (!title.trim()) return

        addTask(title, text)

        setTitle("")
        setText("")

        const textarea = textareaRef.current
        if (textarea) {
            textarea.style.height = "auto"
        }
    }

    function handleTextChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
        setText(e.target.value)

        const textarea = textareaRef.current
        if (textarea) {
            textarea.style.height = "auto"
            textarea.style.height = textarea.scrollHeight + "px"
        }
    }

    return(
        <div className='topBar'>
            <div className="form">
                <input
                    placeholder="Task title (max 60 chars)"
                    value={title}
                    maxLength={60}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                    ref={textareaRef}
                    placeholder="Task text"
                    value={text}
                    onChange={handleTextChange}
                    rows={1}
                />
                <button onClick={handleSubmit}>Add</button>
            </div>
        </div>
    );
}

export default TaskForm;