import { useState } from "react"
import axios from'axios'
import {toast, ToastContainer} from 'react-toastify'
import { useNavigate } from "react-router"

function LoginPage() {
    const navigate = useNavigate()
    const [credentials,setCredentials] = useState({
        email : "",
        password : ""
    })

    const handleInput = (e)=>{
        setCredentials({...credentials , [e.target.name] : e.target.value})
    }   
    
    const handleSubmit = async (e)=>{
        e.preventDefault()
        // const formData = new FormData()
        // formData.append('email',credentials.email)
        // formData.append('password',credentials.password)
        try{
            // const response = await fetch("http://localhost:8000/api/login",{
            //     method : "POST",
            //     header: {"Content-Type ": "application/json"},
            //     body : formData
            // })
            const response = await axios.post('http://localhost:8000/api/login',credentials,{
                validateStatus : ()=> true
            })
            console.log(response.data.status);
            if (response.status === 200){
                toast.success(response.data.message)
                localStorage.setItem('user', JSON.stringify(response.data?.userData))
                setTimeout(()=>{
                    navigate('/')
                },1000)
            }
            else{
                toast.error(response.data.message)
            }
            
            
        }catch (err){
            console.log(err);
            toast.error("Something went Wrong! please try again")
        }
    }

    return (
        <div className="container mt-5">
            <div className="text-center">
                <h3><i className="fas fa-user"></i> Login</h3>
                <p className="text-muted">Login with your registered Email and Password</p>
            </div>
            <form className="p-4 m-auto border rounded shadow" onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
                <div className="mb-4">
                    <label className="form-label">Email</label>
                    <div className="input-group">
                        <span className="input-group-text"><i className="fas fa-envelope"></i></span>
                        <input className="form-control" onChange={handleInput} value={credentials.email} type="email" name="email" placeholder="Enter your Email" required />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <div className="input-group">
                        <span className="input-group-text"><i className="fas fa-key"></i></span>
                        <input type="password" name="password" value={credentials.password} onChange={handleInput} className="form-control" placeholder="Enter Your Password" required />
                    </div>
                </div>
                <button type="submit" className="btn btn-primary w-100 mt-2"><i className="fas fa-sign-in-alt"></i> Login</button>
            </form>
            <ToastContainer/>
        </div>
    )
}

export default LoginPage