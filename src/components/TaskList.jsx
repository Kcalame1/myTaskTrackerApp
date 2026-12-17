import {useState} from 'react';
import './TaskList.css'

function TaskList({tasks, setTasks}) {



    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [newTaskCategory, setNewTaskCategory] = useState("Personal")
    const [newTaskPriority, setNewTaskPriority] = useState("Normal")
    const [newTaskDueDate, setNewTaskDueDate] = useState("")
    const [editingTaskId, setEditingTaskId] = useState(null)
    const [editTitle, setEditTitle] = useState("")
    const [editCategory, setEditCategory] = useState("Personal")
    const [editPriority, setEditPriority] = useState("Normal")
    const [editDueDate, setEditDueDate] = useState("")

// toggle completed
    function toggleTask(id) {
        setTasks(currentTasks => currentTasks.map(task => {
            if (task.id === id) {
                return {
                    ...task,
                    completed: !task.completed
                };
            }

            return task;
        }));
    }

    //delete tasks
    function deleteTask(id) {
        setTasks(currentTasks => currentTasks.filter(task =>
            task.id !== id
        ));
    }

    //edit task
    function editTask(id) {
        setEditingTaskId(id);

        const taskToEdit = tasks.find(task => task.id === id );
        setEditTitle(taskToEdit.title);
        setEditCategory(taskToEdit.category);
        setEditDueDate(taskToEdit.dueDate);
        setEditPriority(taskToEdit.priority);
    }

// add task
    function addTask() {
        
        //avoids adding a task if the user doesn't input a title
        if (newTaskTitle.trim() === "") {
            return;
        }
        
        const newTask = {
            id: Date.now(),
            title: newTaskTitle.trim(),
            category: newTaskCategory,
            priority: newTaskPriority,
            dueDate: newTaskDueDate,
            completed: false
        };

        setTasks(currentTasks => [
            ...currentTasks,
            newTask
        ]);

        setNewTaskTitle("");
        setNewTaskCategory("Personal");
        setNewTaskPriority("Normal");
        setNewTaskDueDate("");
    }

    function saveEdit() {
        setTasks(currentTasks => currentTasks.map(task => {
            if (task.id === editingTaskId) {
                return {
                    ...task,
                    title: editTitle,
                    category: editCategory,
                    priority: editPriority,
                    dueDate: editDueDate

                }
            }

            return task;
        }))

        setEditingTaskId(null);
    }

    

// JSX ============================================================
    return(
        <section className = "task-list">
            <h2 className = "task-list-heading">My Tasks</h2>

            <div className = "task-form">

            <input
                type = "text"
                placeholder = "Enter a task..."
                value = {newTaskTitle}
                onChange = {(e) => setNewTaskTitle(e.target.value)}
            />

            <select

                value = {newTaskCategory}
                onChange = {(e) => setNewTaskCategory(e.target.value)}>

                <option value = "Personal">Personal</option>
                <option value = "Work">Work</option>
                <option value = "School">School</option>

            </select>

            <select

                value = {newTaskPriority}
                onChange = {(e) => setNewTaskPriority(e.target.value)}>

                <option value = "Normal">Normal</option>
                <option value = "Important">Important</option>
                <option value = "Urgent">Urgent</option>

            </select>

            <input
                type = "date"
                value = {newTaskDueDate}
                onChange = {(e) => setNewTaskDueDate(e.target.value)}
            />

            <button onClick = {addTask}>
                + Add Task
            </button>

            </div>

           
        {tasks.length === 0 ? (
            <p className = "empty-message">
                No tasks to display. Add a task to get started.
            </p>
        ) : (
        tasks.map(task => {
            return (
            <div className = "task-card" key={task.id}>

            {editingTaskId === task.id ? (

                // Edit mode
                <div className = "task-edit-form">
                    <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                    />

                    <select
                        value = {editCategory}
                        onChange = {(e) => setEditCategory(e.target.value)}>

                        <option value = "Personal">Personal</option>
                        <option value = "Work">Work</option>
                        <option value = "School">School</option>

                    </select>

                    <select
                        value = {editPriority}
                        onChange = {(e) => setEditPriority(e.target.value)}
                        >
                        <option value = "Normal">Normal</option>
                        <option value = "Important">Important</option> 
                        <option value = "Urgent">Urgent</option>

                    </select>

                    <input
                        type = "date"
                        value = {editDueDate}
                        onChange = {(e) => setEditDueDate(e.target.value)}
                    />

                    <button onClick = {saveEdit}>
                        Save
                    </button>

                    <button onClick = {() => setEditingTaskId(null)}>
                        Cancel
                    </button>
                        

                </div>

            ) : (

                // Normal non-edit mode
                <div className = "task-details">
                    <h3 className = {task.completed ? "completed" : ""}>
                        {task.title}
                    </h3>
                    <p>{task.category}</p>
                    <p className = {`priority ${task.priority.toLowerCase()}`}>{task.priority}</p>
                    <p>{task.dueDate}</p>
                    <p className = {task.completed ? "task-status completed" : "task-status pending"}>
                        {task.completed ? "Complete" : "Pending"}
                    </p>

                    <div className = "task-buttons">

                    <button onClick={() => toggleTask(task.id)}>
                        {task.completed ? "Mark Pending" : "Mark Complete"}
                    </button>

                    <button onClick={() => editTask(task.id)}>
                        Edit
                    </button>

                    <button onClick={() => deleteTask(task.id)}>
                        Delete
                    </button>
                    </div>
                </div>

            )}

        </div>
        );
    })
)}

        </section>
    )
}

export default TaskList