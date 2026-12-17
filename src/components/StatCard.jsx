import './StatCard.css'

function StatCard({ title, value }) {
    return(
        <div className = "stat-card">
            <h3 className = "stat-title">{title}</h3>
            <p>{value}</p>
        </div>
    )
}

export default StatCard