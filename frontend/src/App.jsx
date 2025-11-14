
import AddExpense from './components/expenses/addExpense'
import Dashboard from './components/expenses/dashboard'
import ExpenseReport from './components/expenses/expenseReport'
import ManageExpense from './components/expenses/manageExpense'
import Navbar from './components/header/navbar'
import Home from './components/home/home'
import NotFound from './components/notFound/notFound'
import ChangePassword from './components/user/changePassword'
import LoginPage from './components/user/loginPage'
import Signup from './components/user/signupPage'
import { BrowserRouter,Routes,Route } from 'react-router'

function App() {
    return (
        <div className='App'>
            <BrowserRouter>
            <Navbar/>
                <Routes>
                    <Route path='/' element={<Home/>}/>
                    <Route path='*' element={<NotFound/>}/>
                    <Route path='/signup' element={<Signup/>}/>
                    <Route path='/login' element={<LoginPage/>}/>
                    <Route path='/dashboard' element={<Dashboard/>}/>
                    <Route path='/add_expense' element={<AddExpense/>}/>
                    <Route path='/manage_expense' element={<ManageExpense/>}/>
                    <Route path='/expense_report' element={<ExpenseReport/>}/>
                    <Route path='/change_password' element={<ChangePassword/>}/>
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App
