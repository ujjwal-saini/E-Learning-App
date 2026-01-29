import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
function Register() {

  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const password = watch("password")
  const navigate = useNavigate()

const Submit = (data) => {
  console.log(data);
  navigate("/verify-email", {
    state: { formData: data }
  });
};


  return (
    <div
      className="container-fluid vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: 'linear-gradient(135deg, #4f46e5, #9333ea)'
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ maxWidth: '420px', width: '100%', borderRadius: '14px' }}
      >
        <h3 className="text-center fw-bold mb-4">Register</h3>

        <form onSubmit={handleSubmit(Submit)}>
 
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Full Name"
              {...register("fullName", { required: true })}
            />
            {errors.fullName && <span className="text-danger"> Full Name is required </span>}
          </div>

          <div className="mb-3">
            <input
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="Email"
              {...register("email", {
                required: "Email is required",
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

          <div className="mb-3">
            <select
              className={`form-select ${errors.role ? 'is-invalid' : ''}`}
              {...register("role", { required: true, validate: { notEmpty: value => value !== "" || "Role is required" } })}
            >
              <option value="">Select Role</option>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
            {errors.role && <span className="text-danger"> {errors.role.message} </span>}
          </div>

          <div className="mb-3">
            <input
              type="password"
              className={`form-control ${errors.password ? 'is-invalid' : ''}`}
              placeholder="Password"
              {...register("password", { required: true, minLength: { value: 6, message: "Minimum 6 characters required" } })}
            />
          </div>

          <div className="mb-4">
            <input
              type="password"
              className={`form-control ${errors.confirmPassword ? 'is-invalid' : '' }`}
              placeholder="Confirm Password"
              {...register("confirmPassword", {
                required: true,
                validate: value =>
                  value === password || "Passwords do not match"
              })}
            />
            {errors.confirmPassword && <span className="text-danger"> {errors.confirmPassword.message} </span>}
          </div>

          <button className="btn btn-success w-100 mb-4">
            Register
          </button>

          <p className="text-center text-muted mb-3">
            Or register with
          </p>

          <div className="d-flex gap-2 mb-4">
            <button
              type="button"
              className="btn btn-outline-secondary w-50 d-flex align-items-center justify-content-center gap-2"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
                width="18"
              />
              Google
            </button>

            <button
              type="button"
              className="btn btn-primary w-50 d-flex align-items-center justify-content-center gap-2"
            >
              <img
                src="https://www.svgrepo.com/show/475647/facebook-color.svg"
                alt="facebook"
                width="18"
                 style={{ filter: "brightness(0) invert(1)" }}
              />
              Facebook
            </button>
          </div>

          <p className="text-center text-muted mb-0">
            Already have an account?
            <Link to="/login" className="text-primary ms-1 text-decoration-none">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Register
