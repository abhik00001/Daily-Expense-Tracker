import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { toast, ToastContainer } from "react-toastify"


function AddExpense() {
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem('user'))
    const [data, setData] = useState({
        user:user?.id,
        expenseItem: "",
        expenseCost: "",
        expenseDate: "",
    })
    const handleInput = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    useEffect(()=>{
        if(!user){
            navigate('/login')
        }
    },[])

    const handleSubmit = async (e)=>{
        e.preventDefault()
        try{
            const response = await axios.post('http://localhost:8000/api/add_expense',data,{
                validateStatus : ()=> true
            })
            if (response.status === 200) {
                toast.success(response.data.message)
                setTimeout(()=>{
                    window.location.reload()
                },1000)
            }
            else{
                toast.error('No Content')
                
            }
            
        }catch(err){
            console.log(err);
            toast.error("Error! Try again later")
            // navigate('/add_expense')
        }
    } 


    return (
        <div className="container mt-4">
            <div className="text-center">
                <h2><i className="fas fa-circle-plus me-2"></i>Add Expense</h2>
                <p className="text-muted">Track your new spending here</p>
            </div>
            <form className="p-4 border shadow rounded m-auto mt-4" style={{ maxWidth: "600px" }} onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Expense Item</label>
                    <div className="input-group">
                        <span className="input-group-text"><i className="fas fa-shopping-cart"></i></span>
                        <input type="text" name="expenseItem" onChange={handleInput} value={data.expenseItem} className="form-control" placeholder="Enter Item Name" />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">Expense Cost</label>
                    <div className="input-group">
                        <span className="input-group-text"><i className="fas fa-inr"></i></span>
                        <input type="number" name="expenseCost" onChange={handleInput} value={data.expenseCost} className="form-control" placeholder="Enter Item Cost" />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">Date</label>
                    <div className="input-group">
                        <span className="input-group-text"><i className="fas fa-calendar-alt"></i></span>
                        <input type="date" name="expenseDate" onChange={handleInput} value={data.expenseDate} className="form-control" />
                    </div>
                </div>
                <div className="text-center">
                    <button type="submit" className="btn btn-success w-100"> <i className="fas fa-cart-plus me-2"></i>Submit</button>
                </div>
            </form>
            <ToastContainer/>
        </div>
    )
}

export default AddExpense