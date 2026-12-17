import './App.css'
import {useState, useEffect} from 'react';
import Sidebar from './components/Sidebar'
import StatsGrid from './components/StatsGrid'
import ProgressBar from './components/ProgressBar'
import TaskList from './components/TaskList'

function App() {

  const [activeView, setActiveView] = useState("Dashboard");
  const [selectedCategory, setSelectedCategory] = useState("Personal");

  const [tasks, setTasks] = useState(() => {
      const savedTasks = localStorage.getItem("tasks");

      if (savedTasks) {
        return JSON.parse(savedTasks);
      }

      return [];
    
    });

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed === true).length;
    let filteredTasks = tasks;

    if (activeView === "Completed Tasks") {
      filteredTasks = filteredTasks.filter(task => task.completed === true)
    }

    if (activeView === "Categories") {
      filteredTasks = filteredTasks.filter(task => task.category === selectedCategory)
    }

    useEffect(() => {
      localStorage.setItem("tasks", JSON.stringify(tasks)) //parse => string to javascript || stringify => javascript value to JSON string

    }, [tasks]); // [tasks] tells the useEffect to run when the tasks state is changed. 

  return (
    <div className="app-container">
      <Sidebar 
        activeView = {activeView}
        setActiveView = {setActiveView}
        selectedCategory = {selectedCategory}
        setSelectedCategory = {setSelectedCategory}/>

      <main className="main-content">
        <h1>Dashboard</h1>
        <p>Welcome to TaskFlow</p>

        <StatsGrid tasks = {tasks}/>

        
        <ProgressBar totalTasks={totalTasks} completedTasks={completedTasks} />
        <TaskList tasks = {filteredTasks} setTasks = {setTasks}/>

      </main>
    </div>
  )
}

export default App