import './ProgressBar.css';

function ProgressBar ({ totalTasks, completedTasks }) {

    const progress = totalTasks === 0
        ? 0
        : (completedTasks / totalTasks) * 100;

    const remainingTasks = totalTasks - completedTasks;

    return (
        <section className = "progress-bar">
            <h2>Task Progress</h2>
            <div className = "progress-info">

                <div className = "progress-percentage">
                    <p>{progress.toFixed(0)}%</p>
                </div>

                <div className = "progress-details">
                    <p>{completedTasks} of {totalTasks} tasks completed</p>              
                    <p>{remainingTasks} tasks remaining</p>
                </div>

            </div>

            <div className = "progress-track">
                <div className = "progress-fill" style = {{ width: `${progress}%`}}></div>
            </div>
        </section>
    )
}

export default ProgressBar