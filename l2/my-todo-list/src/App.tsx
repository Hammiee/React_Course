import { useState } from 'react'
import { DndContext, closestCenter } from '@dnd-kit/core'
import type { DragEndEvent } from '@dnd-kit/core'
import { SortableContext, rectSortingStrategy, arrayMove} from '@dnd-kit/sortable'
import './App.css'

import type {Task} from './components/TaskTile'
import TaskTile from './components/TaskTile'
import TaskForm from './components/TaskForm'
import BottomBar from './components/filterBar'

const initialTasks: Task[] = [
  {
      id: crypto.randomUUID(),
      title: "CV",
      text: "Add info about new job & correct the 'about you' section",
      done: false
    },
    {
      id: crypto.randomUUID(),
      title: "React",
      text: "Complete react assignment",
      done: true
    },
    {
      id: crypto.randomUUID(),
      title: "Go to the gym",
      text: "",
      done: false
    }
]

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [showIncomplete, setShowIncomplete] = useState(false)
  const [filter, setFilter] = useState("")

  function addTask(title: string, text: string) {
    const newTask: Task ={
      id: crypto.randomUUID(),
      title,
      text,
      done:false
    }

    setTasks(prev => [...prev, newTask])
  }

  function toggleTask(id: string) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, done: !task.done} : task
      )
    )
  }

   function deleteTask(id:string) {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  //moving tasks before adding @dnd-kit library
  /*function moveUp(id: string) {
    setTasks(prev => {
      const index = prev.findIndex(t => t.id === id)
      if (index === 0) return prev

      const newTasks = [...prev];
      [newTasks[index - 1], newTasks[index]] = [newTasks[index], newTasks[index - 1]]
      
      return newTasks
    })
  }

  function moveDown(id: string) {
    setTasks(prev => {
      const index = prev.findIndex(t => t.id === id)
      if (index === prev.length - 1) return prev

      const newTasks = [...prev];
      [newTasks[index + 1], newTasks[index]] = [newTasks[index], newTasks[index + 1]]
      
      return newTasks
    })
  }*/

  function handleDragEnd(event: DragEndEvent){
    const {active, over} = event
    if (!over || active.id === over.id) return
    
    setTasks((tasks) => {
      const oldIndex = tasks.findIndex(t => t.id === active.id)
      const newIndex = tasks.findIndex(t => t.id === over.id)

      return arrayMove(tasks, oldIndex, newIndex)
    })
  }

  const filteredTasks = tasks
    .filter(task =>
      showIncomplete ? !task.done : true
    )
    .filter(task =>
      task.title.toLowerCase().includes(filter.toLowerCase())
    )
  
  return (
    <>
      <TaskForm addTask={addTask} />

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={filteredTasks.map(t => t.id)}
          strategy={rectSortingStrategy}
        >
          <div className='taskList'>
            {filteredTasks.map(task => (
              <TaskTile
                key = {task.id}
                task = {task}
                toggleTask = {toggleTask}
                deleteTask={deleteTask}
                //moveUp={moveUp}
                //moveDown={moveDown}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <BottomBar
        filter={filter}
        setFilter={setFilter}
        setIncomplete={setShowIncomplete}
        showIncomplete={showIncomplete}
        numberOfTasks={tasks.length}
        numberOfCompleted={tasks.filter(t => t.done).length}
      />

    </>
  )
}

export default App
