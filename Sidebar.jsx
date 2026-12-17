import './Sidebar.css';

function Sidebar({activeView, setActiveView, selectedCategory, setSelectedCategory}) {
    return(
        <aside className = "sidebar">
            <h2 className = "sidebar-logo">TaskFlow</h2>

            <nav className = "sidebar-nav">
                <p className = "nav-heading">MENU</p>

                <button 
                    className = {activeView === "Dashboard" ? "nav-item active" : "nav-item" }
                    onClick = {() => setActiveView("Dashboard")} >
                    Dashboard
                </button>

                <button
                    className = {activeView === "Completed Tasks" ? "nav-item active" : "nav-item"}
                    onClick = {() => setActiveView("Completed Tasks")}>
                        Completed Tasks
                </button>

                <button
                    className = {activeView === "Categories" ? "nav-item active" : "nav-item"}
                    onClick = {() => setActiveView("Categories")}>
                        Categories
                </button>
                {activeView === "Categories" && (
                <select
                    value = {selectedCategory}
                    onChange = {(e) => setSelectedCategory(e.target.value)}>

                    <option value = "Personal">Personal</option>
                    <option value = "Work">Work</option>
                    <option value = "School">School</option>
                </select>
                )}
            </nav>
        </aside>
    )
}

export default Sidebar