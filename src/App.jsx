import { useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  const [task, setTask] = useState('')

  const addTask = () => {
    if (task.trim() === '') return

    const newTask = {
      id: Date.now(),
      text: task,
      done: false,
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id))
  }

  const clearTasks = () => {
    setTasks([])
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-800 sm:text-4xl">
              My To-Do List
            </h1>
            <p className="mt-2 text-slate-500">
              Organize your tasks and stay productive.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addTask()
              }}
              placeholder="Enter a task..."
              className="flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />

            <button
              onClick={addTask}
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Add Task
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {tasks.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500">
                No tasks yet. Add your first task!
              </div>
            ) : (
              tasks.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-3 w-3 rounded-full ${
                        item.done ? 'bg-green-500' : 'bg-yellow-400'
                      }`}
                    ></span>

                    <div>
                      <p
                        className={`font-medium ${
                          item.done
                            ? 'text-slate-400 line-through'
                            : 'text-slate-800'
                        }`}
                      >
                        {item.text}
                      </p>

                      <span
                        className={`text-sm font-semibold ${
                          item.done ? 'text-green-600' : 'text-yellow-600'
                        }`}
                      >
                        {item.done ? 'Done' : 'Not Done'}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleTask(item.id)}
                      className={`rounded-lg px-3 py-2 text-sm font-semibold text-white ${
                        item.done
                          ? 'bg-yellow-500 hover:bg-yellow-600'
                          : 'bg-green-600 hover:bg-green-700'
                      }`}
                    >
                      {item.done ? 'Not Done' : 'Done'}
                    </button>

                    <button
                      onClick={() => deleteTask(item.id)}
                      className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {tasks.length > 0 && (
            <div className="mt-5 flex justify-end">
              <button
                onClick={clearTasks}
                className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Clear All
              </button>
            </div>
          )}

          <div className="mt-10 rounded-xl bg-blue-50 p-5">
            <h2 className="text-xl font-bold text-slate-800">
              Instructions / User Guide
            </h2>

            <div className="mt-3 space-y-2 text-sm text-slate-600">
              <p>
                <strong>1. Add a task:</strong> Type your task in the input box
                and click Add Task.
              </p>
              <p>
                <strong>2. Mark as Done:</strong> Click the Done button beside
                the task.
              </p>
              <p>
                <strong>3. Mark as Not Done:</strong> Click the Not Done button
                to change the task back.
              </p>
              <p>
                <strong>4. Delete a task:</strong> Click the Delete button.
              </p>
              <p>
                <strong>5. Clear all:</strong> Click Clear All to remove all
                tasks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App