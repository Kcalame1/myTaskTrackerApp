import './StatsGrid.css';
import StatCard from './StatCard';

function StatsGrid({tasks}) {

const totalTasks = tasks.length;
const completedTasks = tasks.filter(task => task.completed === true).length;
const pendingTasks = totalTasks - completedTasks;


    return (
        <section className = "stats-grid">
            <StatCard title = "Total Tasks" value = {totalTasks} />
            <StatCard title = "Completed Tasks" value = {completedTasks} />
            <StatCard title = "Pending Tasks" value = {pendingTasks} />
        </section>
    )
}

export default StatsGrid;