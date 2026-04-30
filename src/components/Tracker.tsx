import { useRef, useState, useEffect } from "react";

interface Task {
  id: number;
  text: string;
  completed: boolean;
  priority: string;
}

const TaskTracker = () => {
  const [taskInput, setTaskInput] = useState("");
  const [filter , setFilter] = useState("all")
  const inputRef = useRef<HTMLInputElement>(null);

  const [priority, setPriority] = useState(() => {
    return localStorage.getItem("lastPriority") || "High";
    });
  
  // Saves the previous priority
  useEffect(() => {
    localStorage.setItem("lastPriority", priority);
  }, [priority]);
  
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Save tasks when there is a change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => { 
    if (taskInput.trim() === "") return;

    const newTask: Task = {
      id: Date.now(),
      text: taskInput,
      completed: false,
      priority,
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
    inputRef.current?.focus();
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? {...task, completed: !task.completed }
          : task
      )
    );
  };
  
  const filteredTasks = tasks.filter(task =>
  filter === "all" ? true : task.priority === filter
);
    
    return (
      <section className="flex flex-col items-center">
          <h1 className="text-3xl font-bold underline mb-4">Task Tracker</h1>
          <div className="flex gap-2 mb-6">
            <input
              ref={inputRef} 
              className="border p-2 rounded w-full"
              placeholder='Type task here'
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              />
            <select
              className="border p-2 rounded"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High</option>
              <option value="Low">Low</option>
            </select>
            <button
              onClick={addTask}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Add
            </button>
            </div>
          

            <div className="flex items-center mb-4">
              <label className="mr-2 font-medium">Filter by priority:</label>
              <select
                className="border p-2 rounded"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All</option>
                  <option value="High">High</option>
                  <option value="Low">Low</option>
                </select>
            </div>
          

          <ul className="space-y-2">
            {filteredTasks.map(task => (
              <li
                key={task.id}
                className="w-96 gap-3 border p-3 rounded"
              >
                <span className="text-xs text-blue-600">
                  Priority: {task.priority}
                </span>  
                <div className="flex gap-3">
                  <span
                    className={`flex-1 ${
                      task.completed ? "line-through text-gray-500" : ""
                    }`}
                    >
                      Task: {task.text}
                  </span>

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                </div>

              </li>
            ))}
          </ul>
      </section>
    )
}

export default TaskTracker;