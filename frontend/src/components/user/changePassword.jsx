import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { toast, ToastContainer } from "react-toastify"

function ChangePassword() {
    const user = JSON.parse(localStorage.getItem('user'))
    const navigate = useNavigate()
    useEffect(()=>{
        if(!user){
            navigate('/login')
        }
    },[])
    const [confirmPassword,setConfirmPassword] = useState('')
    const [passwords,setPasswords] = useState({
        // user:user.id,
        old_password:'',
        new_password:'',
    })

    const handleInput = (e)=>{
        setPasswords({...passwords,[e.target.name]:e.target.value})
    }
    // console.log(passwords);
    
    const handleSubmit = async (e)=>{
        e.preventDefault()
        try{
            if (confirmPassword === passwords.new_password){
                const response = await axios.patch(`http://localhost:8000/api/change_password/${user.id}`,passwords,{
                    validateStatus : ()=> true
                })
                if (response.status === 401 || response.status === 404){
                    toast.error(response.data.message,{
                        autoClose:1000
                    })
                    console.log(response);
                }else{
                    toast.success(response.data.message,{

                        autoClose:1500
                    })
                    setTimeout(()=>{

                        window.location.reload()
                    },2000)
                }
            }else{
                toast.error('New Password and Confirm Password not matched!',{
                    autoClose:1000
                })
            }
        }catch(err){
            console.log(err);
            toast.error('Something went wrong!.')
        }
    }
    return (
        <div className="container mt-4">
            <div className="text-center">
                <h2><i className="fas fa-key me-1"></i>Change Password</h2>
                <p className="text-muted">Update your Password</p>
            </div>
            <form className="p-4 border rounded-4 shadow w-50 m-auto" onSubmit={handleSubmit}>
                <div className="mb-3">
                    <div className="form-group">
                        <label className="form-label">Old Password</label>
                        <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-key"></i></span>
                            <input type="password" className="form-control" name="old_password" value={passwords.old_password} onChange={handleInput} />
                        </div>
                    </div>
                </div>
                <div className="mb-3">
                    <div className="form-group">
                        <label className="form-label">New Password</label>
                        <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-key"></i></span>
                            <input type="password" className="form-control" name="new_password" value={passwords.new_password} onChange={handleInput} />
                        </div>
                    </div>
                </div>
                <div className="mb-3">
                    <div className="form-group">
                        <label className="form-label">Confirm Password</label>
                        <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-key"></i></span>
                            <input type="password" className="form-control" name="confirmPassword" onChange={(e)=>setConfirmPassword(e.target.value)} value={confirmPassword}/>
                        </div>
                    </div>
                </div>
                <div className="text-center">
                    <button type="submit" className="btn btn-success w-100 mt-2">
                        <i className="fas fa-save me-1"></i>Save Changes
                    </button>
                </div>
            </form>
            <ToastContainer/>
        </div>
    )
}

export default ChangePassword 