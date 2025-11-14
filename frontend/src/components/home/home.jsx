import { Link } from 'react-router'
function Home() {
    const user = localStorage.getItem('user')
    return (
        <div className="container text-center mt-5">
            <h1>Welcome to <span className="text-primary">Daily Expense Tracker</span></h1>
            <p className="lead"><strong>Track Your Daily Expenses</strong> <small className='text-muted'>easily and efficiently.</small></p>
            <div>
                {
                    user ? (
                        <>
                            <Link className='btn btn-warning me-2' to="/dashboard">
                            <i className='fas fa-tachometer-alt me-2'></i>Go to Dashboard</Link>
                        </>
                    ) : (
                        <>
                            <Link className='btn btn-primary me-2' to="/signup"><i className='fas fa-user-plus me-2'></i>Sign Up</Link>
                            <Link className='btn btn-secondary me-2' to="/login"><i className='fas fa-sign-in me-2'></i>Login</Link>
                        </>
                    )
                }
            </div>
        </div>
    )
}

export default Home