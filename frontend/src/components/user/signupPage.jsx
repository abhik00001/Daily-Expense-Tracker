import 'react-toastify/dist/ReactToastify.css'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'

function Signup() {
    const navigate = useNavigate()
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [data, setData] = useState({
        fullName: "",
        email: "",
    })

    const handleInput = (e) => {
        // setData((prev) => ({
        //     ...prev, [e.target.name]: e.target.value
        // }))

        // ...spread variable
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('fullName', data.fullName)
        formData.append('email', data.email)
        formData.append('password', password)
        if (password === confirmPassword) {
            try {
                // const response = await fetch('http://localhost:8000/api/signup', {
                //     method: 'POST',
                //     header: { 'Content-Type': 'application/json' },
                //     // body: JSON.stringify(formData)
                //     body: formData
            // })

                // axios
                const response = await axios.post('http://localhost:8000/api/signup',formData)

                if (response.status === 201) {
                    toast.success('Signup Successfull! Please Login');
                    setTimeout(() => {
                        navigate('/login')
                    },1000)

                }
                else{         
                    // const res = await response.json()
                    console.log('response');
                    toast.error(response.status)
                }
            } catch (error) {
                console.log('Error:', error);
                toast.error(error.response.data.message)
            }
        }
    }

    return (
        <div className="container mt-5">
            <div className="text-center">
                <h2><i className="fas fa-user-plus me-2"></i> Sign Up</h2>
                <p className="text-muted"> Create your account to start tracking expenses </p>
            </div>
            {/* <hr /> */}
            <form className="p-4 border rounded shadow m-auto" style={{ maxWidth: "400px" }} onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <div className="input-group">
                        <span className="input-group-text"><i className="fas fa-user"></i></span>
                        <input onChange={handleInput} value={data.fullName} type="text" name="fullName" className="form-control" placeholder="Enter your Name" required />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <div className="input-group">
                        <span className="input-group-text"><i className="fas fa-envelope"></i></span>
                        <input type="email" name="email" onChange={handleInput} value={data.email} className="form-control" placeholder="Enter your Email" required />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <div className="input-group">
                        <span className="input-group-text"><i className="fas fa-key"></i></span>
                        <input type="password" name="password" onChange={(e) => setPassword(e.target.value)} className="form-control" placeholder="Create Password" required />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">Confirm Password</label>
                    <div className="input-group">
                        <span className="input-group-text"><i className="fas fa-key"></i></span>
                        <input type="password" name="confirmPassword" onChange={(e) => setConfirmPassword(e.target.value)} className="form-control" placeholder="Confirm Password" required />
                    </div>
                </div>
                {
                    confirmPassword === "" ? "" :
                        password === confirmPassword ?
                            <p style={{ color: 'green' }}> <i className='fas fa-check'></i> Password match </p> :
                            <p style={{ color: 'red' }}> <i className='fas fa-xmark'></i> Password not match </p>
                }
                {
                    password === confirmPassword ?
                        <button type="submit" className="btn btn-primary w-100 mt-2"> <i className="fas fa-user-plus"></i> Submit</button> :
                        <button type="submit" className="btn btn-primary w-100 mt-2" disabled> <i className="fas fa-user-plus"></i> Submit</button>
                }
            </form>
            <ToastContainer />
        </div>
    )
}

export default Signup;