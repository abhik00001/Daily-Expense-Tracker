import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { toast } from "react-toastify"

function ExpenseReport() {
    const user = JSON.parse(localStorage.getItem('user'))
    const [data, setData] = useState([])
    const navigate = useNavigate()
    const fetchData = async () => {
        try {
            const response = await axios.get(`http://localhost:8000/api/manage_expense/${user.id}`)
            setData(response.data.data)
        } catch (err) {
            toast.error('Some Error occurred')
        }
    }
    useEffect(() => {
        if (!user) {
            navigate('/login')
        }
        fetchData()
    }, [])

    const [date, setDate] = useState({
        fromDate: '',
        toDate: '',
    })
    const handleInput = (e) => {
        setDate({ ...date, [e.target.name]: e.target.value })
    }

    const [filterContent, setFilterContent] = useState([])

    let total = 0
    filterContent.map((value, index) => {
        total = Number(total) + Number(value.expenseCost)
    })


    const handleSubmit = (e) => {
        e.preventDefault()
        const searchFilter = data.filter((value) => {
            // const items = value.date
            return value.expenseDate >= date.fromDate && value.expenseDate <= date.toDate
        })
        setFilterContent(searchFilter)
    }

    return (
        <div className="container mt-4">
            <div className="text-center">
                <h2><i className="fas fa-file-alt me-2"></i>Expense Report</h2>
                <p className="text-muted">Find expenses through date</p>
            </div>
            <div className="p-2 border shadow rounded-4 m-auto" style={{ maxWidth: "900px" }}>
                <div className="row m-auto ms-5 mb-3 g-3" >
                    <div className="col-md-4">
                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="fas fa-calendar-alt me-2"></i>
                            </span>
                            <input type="date" name="fromDate" onChange={handleInput} className="form-control" value={date.fromDate} />
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="fas fa-calendar-alt me-2"></i>
                            </span>
                            <input type="date" name="toDate" onChange={handleInput} value={date.toDate} className="form-control" />
                        </div>
                    </div>
                    <div className="col-md-4">
                        <button type="submit" className="btn btn-success w-100" onClick={handleSubmit}><i className="fas fa-search"></i>Search</button>
                    </div>
                </div>
            </div>
            <div className="p-3 border shadow rounded-4 m-auto mt-3" style={{ maxWidth: '900px' }}>
                <table className="table table-striped table-bordered text-center ">
                    <thead>
                        <tr>
                            <td>Sr.No.</td>
                            <td>Expense Date</td>
                            <td>Expense Item</td>
                            <td>Expense Cost</td>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            filterContent.length > 0 ? (
                                <>

                                    {filterContent.map((value, index) => (
                                        <tr key={value.id}>
                                            <td>{index + 1}</td>
                                            <td>{value.expenseDate}</td>
                                            <td>{value.expenseItem}</td>
                                            <td>{value.expenseCost}</td>
                                        </tr>
                                    ))}
                                    
                                    < tr >
                                        <td colSpan={3}>Total :</td>
                                        <td className="fw-bold">{total}</td>
                                    </tr>

                                </>
                            ) : (
                                <tr>
                                    <td colSpan={4}>No expense found</td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>


        </div >
    )
}

export default ExpenseReport