import { Link, useNavigate } from "react-router"
function Navbar() {
    const user = localStorage.getItem('user')
    const navigate = useNavigate()
    const handleLogout = ()=>{
        localStorage.removeItem('user')
        navigate('/')
    }
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="#"><i className="fas fa-wallet me-2"></i>Expense Tracker</Link>
                <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item active">
                            <Link className="nav-link" to="/"><i className="fas fa-home me-1"></i>Home</Link>
                        </li>

                        {
                            user ? (
                                <>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/dashboard"><i className="fas fa-tachometer me-2"></i>Dashboard</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/add_expense"><i className="fas fa-plus me-1"></i>Add Expense</Link>
                                    </li>

                                    <li className="nav-item">
                                        <Link className="nav-link" to="/manage_expense"><i className="fas fa-tasks me-1"></i>Manage Expense</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/expense_report"><i className="fas fa-file-alt me-1"></i>Expense Report</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/change_password"><i className="fas fa-key me-1"></i>Change Password</Link>
                                    </li>
                                    <button className="btn btn-danger btn-sm ms-2" onClick={handleLogout}>
                                        <i className="fas fa-sign-out me-1"></i>Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/signup"><i className="fas fa-user-plus me-2"></i>Sign Up</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/login"><i className="fas fa-sign-in me-2 "></i>Login</Link>
                                    </li>
                                </>
                            )
                        }



                    </ul>
                </div>
            </div>
        </nav>

    )
}

export default Navbar