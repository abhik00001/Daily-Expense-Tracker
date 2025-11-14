import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { toast, ToastContainer } from 'react-toastify'

function ManageExpense() {
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem('user'))
    const [data, setData] = useState([])
    const fetchData = async () => {
        try {
            const response = await axios.get(`http://localhost:8000/api/manage_expense/${user.id}`)
            setData(response.data.data)
        } catch (err) {
            console.log(err);

        }
    }
    useEffect(() => {
        if (!user) {
            navigate('/login')
        }
        fetchData()
    }, [])

    // const [num,setNum] = useState([])
    let grandTotal = 0
    data.map((value, index) => {
        // setNum(value.expenseCost)
        grandTotal = Number(grandTotal) + Number(value.expenseCost)
    })

    const [editExpense, setEditExpense] = useState(null)
    const handleEdit = (exp) => {
        setEditExpense(exp)
    }

    const handleDelete = async (id) => {
        try {
            const response = await axios.delete(`http://localhost:8000/api/delete_expense/${id}`)
            if (response.status === 200) {
                toast.success(response.data.message, {
                    autoClose: 1000
                })
            }
            else {
                toast.error(response.data.message)
            }
            fetchData()
        } catch (err) {
            console.log(err);
            toast.error('Something went wrong!')
        }
    }

    const handleInput = (e) => {
        setEditExpense({ ...editExpense, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
        try {
            const response = await axios.put(`http://localhost:8000/api/update_expense/${editExpense.id}`, editExpense, {
                validateStatus: () => true
            })
            if (response.status === 200) {
                toast.success(response.data.message, {
                    autoClose: 1000
                })
                setEditExpense(null)
                fetchData()
            }
            else {
                toast.error(response.data.message)
                setTimeout
            }

        } catch (err) {
            console.log(err);
            toast.error('Some Error occurred!!')
        }
    }
    return (
        <div className='container mt-3'>
            <div className="text-center">
                <h2><i className='fas fa-tasks-alt me-2'></i>Manage Expenses</h2>
                <p className="text-muted">View and Update your expenses</p>
            </div>

            <table className="table table-striped table-bordered  boxed shadow text-center m-auto" style={{ maxWidth: "650px" }}>
                <thead>
                    <tr className='dark'>
                        <th scope='col'>Sr.No.</th>
                        <th scope='col'>Expense Date</th>
                        <th scope='col'>Expense Item</th>
                        <th scope='col'>Expense Cost</th>
                        <th scope='col'>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.length > 0 ?
                            (
                                <>
                                    {
                                        data.map((value, index) => {
                                            return (
                                                <tr key={value.id}>
                                                    <td scope='row'>{index + 1}</td>
                                                    <td>{value.expenseDate}</td>
                                                    <td>{value.expenseItem.toUpperCase()}</td>
                                                    <td>{value.expenseCost}</td>
                                                    <td>
                                                        <button className='btn btn-primary ms-2' onClick={() => handleEdit(value)}><i className='fas fa-edit me-1'></i></button>
                                                        <button className='btn btn-danger ms-2' onClick={() => handleDelete(value.id)}><i className='fas fa-trash-alt me-1'></i></button>
                                                    </td>
                                                </tr>
                                            )
                                        })
                                    }
                                    <tr>
                                        <td colSpan={3}>Grand Total </td>
                                        <td colSpan={1}><b><i className='fas fa-inr'></i>{grandTotal}</b> </td>
                                        <td colSpan={3}></td>
                                    </tr>

                                </>
                            ) :
                            (<tr>
                                <td colSpan="5" className='text-muted'> <i className='fas fa-exclamation-circle me-2'></i>No expenses found</td>
                            </tr>)
                    }

                </tbody>
            </table>
            <hr />

            {/* <!-- Modal --> */}

            {editExpense && (
                <div className="modal show d-block" >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header bg-primary text-white">
                                <h5 className="modal-title" id="exampleModalLabel"> <i className='fas fa-pen'></i> Edit Expense </h5>
                                <button className='btn-close' onClick={() => setEditExpense(null)}></button>
                            </div>
                            <div className="modal-body">
                                {/* --- content ---- */}
                                <div className="mb-3">
                                    <label className="form-label">Expense Item</label>
                                    <div className="input-group">
                                        <span className="input-group-text"><i className="fas fa-shopping-cart"></i></span>
                                        <input type="text" name="expenseItem" className="form-control" placeholder="Enter Item Name" value={editExpense.expenseItem} onChange={handleInput} />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Expense Cost</label>
                                    <div className="input-group">
                                        <span className="input-group-text"><i className="fas fa-inr"></i></span>
                                        <input type="number" name="expenseCost" className="form-control" placeholder="Enter Item Cost" value={editExpense.expenseCost} onChange={handleInput} />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Date</label>
                                    <div className="input-group">
                                        <span className="input-group-text"><i className="fas fa-calendar-alt"></i></span>
                                        <input type="date" name="expenseDate" className="form-control" value={editExpense.expenseDate} onChange={handleInput} />
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setEditExpense(null)}>Close</button>
                                <button type="button" className="btn btn-primary" onClick={handleSubmit}>Save changes</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}


            <ToastContainer />
        </div>
    )
}

export default ManageExpense
