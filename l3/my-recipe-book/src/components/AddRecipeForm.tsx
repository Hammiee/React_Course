import { useState } from "react";
import { useRecipeContext } from "../context/useRecipeContext";

export default function AddRecipeForm() {
    const {dispatch} = useRecipeContext();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();//dont reload browser
        if (!title || !content) return;
        
        dispatch({ type: "ADD", payload: { title, content } });
        setTitle("");
        setContent("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                placeholder="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <textarea
                rows={5}
                style={{ whiteSpace: "pre-wrap" }}
                placeholder="Content"
                value={content}
                onChange={e => setContent(e.target.value)}
            />
            <button type="submit">Add</button>
        </form>
    )
}