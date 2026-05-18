import React from 'react';
import { useForm } from 'react-hook-form';

export default function Register() {
    const { handleSubmit, register, getValues, formState: { errors } } = useForm();
    
    const onSubmit = (data) => {
        console.log("Form Data:", data);
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="mb-4">
                        <h2 className="fw-bold h4 mb-1">Create Account</h2>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-4 border rounded shadow-sm">
                        
                        <div className="mb-3">
                            <label className="form-label small fw-semibold  text-muted">Name</label>
                            <input type="text" 
                                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                {...register("name", { required: "Name is required" })}
                            />
                            {errors.name && <div className="invalid-feedback small">{errors.name.message}</div>}
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold text-muted">Email</label>
                            <input type="email" 
                                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                {...register("email", { 
                                    required: "Email is required",
                                    pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
                                })}
                            />
                            {errors.email && <div className="invalid-feedback small">{errors.email.message}</div>}
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold  text-muted">User name</label>
                            <input type="text" 
                                className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                                {...register("username", { 
                                    required: "Username is required",
                                    validate: v => !v.includes(" ") || "No spaces allowed"
                                })}
                            />
                            {errors.username && <div className="invalid-feedback small">{errors.username.message}</div>}
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold  text-muted">Password</label>
                            <input type="password" 
                                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                {...register("password", { 
                                    required: "Password is required",
                                    minLength: { value: 8, message: "At least 8 characters" },
                                    pattern: {
                                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[*@%$#])/,
                                        message: "Must include caps, numbers & symbols"
                                    }
                                })}
                            />
                            {errors.password && <div className="invalid-feedback small">{errors.password.message}</div>}
                        </div>
                        <div className="mb-4">
                            <label className="form-label small fw-semibold  text-muted">Confirm Password</label>
                            <input type="password" 
                                className={`form-control ${errors.confirmpassword ? 'is-invalid' : ''}`}
                                {...register("confirmpassword", { 
                                    required: "Please confirm password",
                                    validate: v => v === getValues("password") || "Passwords do not match"
                                })}
                            />
                            {errors.confirmpassword && <div className="invalid-feedback small">{errors.confirmpassword.message}</div>}
                        </div>
                        <button type="submit" className="btn btn-primary w-100 py-2 fw-bold shadow-sm">
                            Sign Up
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}