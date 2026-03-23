import { useEffect, useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskName, setTaskName] = useState('')

  const API_BASE_URL = 'http://localhost:5000'

  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/tasks`)
      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const addTask = async () => {
    if (!taskName.trim()) return

    try {
      const response = await fetch(`${API_BASE_URL}/api/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: taskName }),
      })

      if (!response.ok) {
        throw new Error('Failed to add task')
      }

      setTaskName('')
      fetchTasks()
    } catch (error) {
      console.error('Error adding task:', error)
    }
  }

  return (
    <div className="App">
      <h1>TaskFlow</h1>

      <input
        type="text"
        placeholder="Add a task"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      {tasks.length > 0 ? (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.name} {task.completed ? '(Completed)' : ''}
            </li>
          ))}
        </ul>
      ) : (
        <p>No tasks yet!</p>
      )}
    </div>
  )
}

export default App