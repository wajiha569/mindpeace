import {useState, useRef, useEffect} from "react";
import Timer from "./Timer";
import Tasks from "./Tasks";
import Dashboard from "./Dashboard";
export default function App(){
  const inputRef = useRef(""); // for input field
  const [newTask, setNewTask] = useState([])
  const [currentTask, setCurrentTask] = useState("");
  const [completedTasks, setCompletedTasks] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastCompletedDate, setLastCompletedDate] = useState(null);
  const [todaysFocus, setTodaysFocus] = useState(0);
  // TO SAVE TASK LIST
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      const parsedTasks = JSON.parse(storedTasks);
      setNewTask(parsedTasks);

      parsedTasks.map(
      (prevTasks) => {
        if (prevTasks.completed == true){
          setCompletedTasks(prev => prev + 1);
        }});
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(newTask));
  }, [newTask]);

  // TO SAVE STREAK AND COMPLETED TASKS
  useEffect(() => {
    const storedStreak = localStorage.getItem("streaks");
    if (storedStreak) {
      setStreak(JSON.parse(storedStreak));
    }
  }, [])
  useEffect(() => {
    localStorage.setItem("streaks", JSON.stringify(streak));
  }, [streak])

  // HANDLE ADDING NEW TASK
    const handleTasks = (task) => {
      const newTaskItem = {
        id: Date.now(),
        key:Date.now(),
        text: task,
        completed: false
      };
      
      setNewTask(prevTasks => [...prevTasks, newTaskItem]);
      inputRef.current.value="";
    }

  // HANDLE TODAYS FOCUS
    useEffect(() => {
      const storedFocus = localStorage.getItem("todaysFocus");
      if (storedFocus) {
      setTodaysFocus(JSON.parse(storedFocus));
    }
    }, [])
    useEffect(() => {
      localStorage.setItem("todaysFocus", JSON.stringify(todaysFocus));
    }, [todaysFocus])
    
  return (
    <>
        <header className="header">
      <h1>🧠 MindSpace</h1>
      <button className="theme-toggle">🌙</button>
    </header>

  <main className="main">
    <aside className="sidebar">
      <Tasks tasks={newTask} setNewTask={setNewTask} handleTasks={handleTasks} inputRef={inputRef} checked={newTask.completed} currentTask={currentTask} setCurrentTask={setCurrentTask} completedTasks={completedTasks} setCompletedTasks={setCompletedTasks} streak={streak} setStreak={setStreak} lastCompletedDate={lastCompletedDate} setLastCompletedDate={setLastCompletedDate} />
    </aside>

    <section className="focus-section">
      <Timer duration={60000} currentTask={currentTask} setCurrentTask={setCurrentTask} completedTasks={completedTasks} setCompletedTasks={setCompletedTasks} streak={streak} setStreak={setStreak} todaysFocus={todaysFocus} setTodaysFocus={setTodaysFocus}/>
    </section>

    <section className="dashboard">
      <Dashboard completedTasks={completedTasks} setCompletedTasks={setCompletedTasks} streak={streak} setStreak={setStreak} lastCompletedDate={lastCompletedDate} setLastCompletedDate={setLastCompletedDate} todaysFocus={todaysFocus} setTodaysFocus={setTodaysFocus}/>
    </section>
  </main>

  <footer className="footer">
    <p>© 2025 MindSpace. Focus smarter.</p>
  </footer>
    </>
  )
}