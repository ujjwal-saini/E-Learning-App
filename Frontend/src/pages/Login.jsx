import React from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'

function Login() {
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors }} = useForm()

  const onSubmit = (data) => {
    console.log(data)
    toast.success('Login Successful!', { position: 'top-right',autoClose: 2000,})
    setTimeout(() => {
      navigate('/')
    }, 2000)
  }

  return (
    <>
      <ToastContainer />

      <div
        className="container-fluid vh-100 d-flex justify-content-center align-items-center"
        style={{ background: 'linear-gradient(135deg, #4f46e5, #9333ea)' }}>
        <div className="card shadow-lg p-4" style={{ maxWidth: '400px', width: '100%', borderRadius: '12px' }}>
          <h3 className="text-center fw-bold mb-4">Login</h3>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                placeholder="Email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Enter valid email'
                  }
                })}
              />
              {errors.email && (
                <div className="invalid-feedback">
                  {errors.email.message}
                </div>
              )}
            </div>

            <div className="mb-4">
              <input
                type="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                placeholder="Password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Minimum 6 characters required'
                  }
                })}
              />
              {errors.password && ( <div className="invalid-feedback"> 
                {errors.password.message}
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-4">
              Login
            </button>

          </form>

          <p className="text-center text-muted mb-3">Or login with</p>

          <div className="d-flex gap-2 mb-4">
            <button className="btn btn-outline-secondary w-50 d-flex justify-center align-center gap-1.5"> <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
                width="18"
              />Google</button>
            <button className="btn btn-primary w-50 d-flex justify-center gap-1.5"> <img
                src="https://www.svgrepo.com/show/475647/facebook-color.svg"
                alt="facebook"
                width="18"
                 style={{ filter: "brightness(0) invert(1)" }}
               
              />Facebook</button>
          </div>

          <p className="text-center text-muted mb-0">
            Don’t have an account?
            <Link to="/register" className="text-primary ms-1 text-decoration-none">
              Register
            </Link>
          </p>

        </div>
      </div>
    </>
  )
}

export default Login
