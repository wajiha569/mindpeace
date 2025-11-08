import { useState, useEffect } from "react";

export default function Tasks({
  inputRef,
  tasks,
  setNewTask,
  handleTasks,
  currentTask,
  setCurrentTask,
  //focusedTime,
  //setFocusedTime,
  completedTasks,
  setCompletedTasks,
  streak,
  setStreak,
  lastCompletedDate,
  setLastCompletedDate, //
}) {
  const [selectedTaskId, setSelectedTaskId] = useState(null);


  // GETTING THE VALUE IN placeholder
  const handleSubmit = (e) => {
    e.preventDefault();
    const taskText = inputRef.current.value;
    handleTasks(taskText);
    inputRef.current.value = "";
  };

  /*function handleCompleted(e) {
    const isChecked = e.target.checked;

      if (isChecked) {
        setCompletedTasks(prev => prev + 1);
      } else {
        setCompletedTasks(prev => Math.max(prev - 1, 0)); // prevent negatives
        return;
      }
      //setLastCompletedDate(new Date(Date.now() - 1000 * 60 * 60 * 24)); // yesterday
      setLastCompletedDate(new Date(Date.now() - 1000 * 60 * 60 * 24 * 3)); // 3 days ago
    const today = new Date();
    console.log(today);
    if (lastCompletedDate) {
      const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const lastMidnight = new Date(lastCompletedDate.getFullYear(), lastCompletedDate.getMonth(), lastCompletedDate.getDate());
      const differenceInDay = (todayMidnight - lastMidnight) / (1000 * 60 * 60 * 24);
      console.log(differenceInDay);
      console.log("Last:", lastCompletedDate);
      console.log("Today:", today);
      console.log("Difference in days:", differenceInDay);  

    if (differenceInDay === 1){
      setStreak(prev => prev + 1)
      setLastCompletedDate(today);
    } else if (differenceInDay > 1){
      setStreak(0)
      setLastCompletedDate(today);
    } else if (differenceInDay === 0){
      return;
    }
    } else if (!lastCompletedDate){
      setStreak(1);
      setLastCompletedDate(today);
      return;
    }}*/

      // 
  function handleCompleted(e) {
    const isChecked = e.target.checked;

    // Update completed tasks count
    if (isChecked) {
        setCompletedTasks(prev => prev + 1);
      } else {
        setCompletedTasks(prev => Math.max(prev - 1, 0));
        return; // IMPORTANT: don't run streak logic on uncheck
    }
    const today = new Date();
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    // ensure lastCompletedDate is a Date or null
    const lastDateObj = lastCompletedDate ? new Date(lastCompletedDate) : null;

    if (!lastDateObj || isNaN(lastDateObj.getTime())) {
      // first ever completion
      setStreak(1);
      setLastCompletedDate(today);
      return;
    }
    
      console.log("handleCompleted ran!")

    const lastMidnight = new Date(
      lastDateObj.getFullYear(),
      lastDateObj.getMonth(),
      lastDateObj.getDate()
    );

    const differenceInDays = Math.round((todayMidnight - lastMidnight) / (1000 * 60 * 60 * 24));
    console.log('differenceInDays:', differenceInDays);

    if (differenceInDays === 0) {
      // same day — do nothing
      return;
    }

    if (differenceInDays === 1) {
      // consecutive day — increment streak
      setStreak(prev => prev + 1);
    } else if (differenceInDays > 1) {
      // missed day(s) — reset streak to 0 (or 1 if you want to immediately start a new streak)
      setStreak(0);
    }

    setLastCompletedDate(today);
};

  function toggleTaskCompletion(id) {
  setNewTask(prev =>
    prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    )
  );
  console.log("toggleTaskCompletion ran!")
};
  function onTaskToggle(id, e) {
    toggleTaskCompletion(id);
    handleCompleted(e);
  }


  useEffect(() => {
    console.log(completedTasks)
  }, [completedTasks])
  useEffect(() => {
    console.log(`🔁 streak updated:", streak)${streak}`);
  }, [streak])

  const workOn = (id) => {
    if (selectedTaskId === id) {
      // if clicking same task again, unselect it
      setSelectedTaskId(null);
      setCurrentTask("");
    } else {
      const selectedTask = tasks.find((task) => task.id === id);
      if (selectedTask) {
        setSelectedTaskId(id);
        setCurrentTask(selectedTask.text);
      }
    }
  };

  useEffect(() => {
    console.log("Currently working on:", currentTask);
  }, [currentTask]);

  return (
    <>
      <h2>Tasks</h2>
      <form className="task-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Add new task..." required ref={inputRef} />
        <button type="submit">+</button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`task-item ${selectedTaskId === task.id ? "active-task" : ""} fade-in`}
          >
            <input 
              type="checkbox" 
              checked={task.completed} 
              onChange={(e) => onTaskToggle(task.id, e)} />
            <span className="task-text">{selectedTaskId === task.id ? "" : task.text}</span>
            <button
              className={selectedTaskId === task.id ? "working-on task-btn" : "work-on task-btn"}
              onClick={() => workOn(task.id)}
            >
              <span className="btn-text">
                {selectedTaskId === task.id ? "Working On" : "Work On"}
              </span>
              <div className="spinner"></div>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
