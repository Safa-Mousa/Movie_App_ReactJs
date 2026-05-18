import React, { useState } from 'react'
import { FaEye, FaEyeSlash } from 'react-icons/fa';

export default function Login() {
    const [user,setUser]=useState({
        email:"",
        password:""
    })
    const[errors,setErrors]=useState({
        emailErr:null,
        passwordErr:null
    })
    const[showPass,setShowPass]=useState(false)
    const handleChange=(evt)=>{
        const {  value } = evt.target;
        if(evt.target.name=="email"){
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            setUser({...user,email:evt.target.value})
            setErrors({...errors,emailErr:(evt.target.value.length==0)?'Email is Required':(!emailRegex.test(value))?'Email should be xxx@xxxx.com':null})
        }
        else if(evt.target.name=="password"){
            setUser({...user,password:evt.target.value})
            setErrors({...errors,passwordErr:(evt.target.value==0)?'password is required':(evt.target.value.length<8)?'Password should be at least 8 chars':null})
        }

    }
    const handleSubmit=(evt)=>{
        evt.preventDefault()
        console.log(user)

    }
    return (
    <>
    <div className='container'></div>
    <div className='row'>
    <div className='col-md-6 mt-5 mx-auto'>
        <form onSubmit={(e)=>{handleSubmit(e)}}>
    <div className="form-group">
    <label htmlFor="exampleInputEmail1">Email address</label>
    <input type="email" className={`form-control ${errors.emailErr ? 'border-danger border-2 shadow-none' : ''}`} id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email"
        value={user.email} name='email'
        onChange={(e)=>{handleChange(e)}}
        />
    {errors.emailErr&& <small id="emailHelp" class="form-text text-muted text-danger">{errors.emailErr}</small>}
    </div>
    <div className="form-group">
    <label htmlFor="exampleInputPassword1">Password</label>

    <div className="input-group">
    <input
        type={showPass ? "text" : "password"}
            className={`form-control ${errors.passwordErr ? 'border-danger border-2 shadow-none' : ''}`}
        id="exampleInputPassword1"
        placeholder="Password"
        value={user.password}
        name="password"
        onChange={handleChange}
    />

    <span
        className="input-group-text"
        style={{ cursor: "pointer" }}
        onClick={() => setShowPass(!showPass)}
    >
        {showPass ? <FaEye /> : <FaEyeSlash /> }
    </span>
    </div>

    {errors.passwordErr && (
    <small className="form-text text-danger">
        {errors.passwordErr}
    </small>
    )}
</div>

    <button type="submit"
    disabled={(errors.emailErr || errors.passwordErr||user.email==''||user.password=='')}
    className="btn btn-primary mt-3">Submit</button>
</form>
    </div>
    </div>

    </>
    )
}
