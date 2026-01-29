import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function Verifyemail() {
    const navigate = useNavigate();
    const location = useLocation();
   const formData = location.state?.formData;
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const email = formData?.email;

     console.log(formData);

    if (!formData) {
        return (
            <div className="text-center mt-5">
                <h4>No registration data found ❌</h4>
                <button className="btn btn-primary mt-3" onClick={() => navigate("/register")}>
                    Go to Register
                </button>
            </div>
        );
    }
      
   const handleVerifyEmail = async () => {
        try {
            setLoading(true);
            const res = await axios.post("http://localhost:5000/send-verification", {
                email: email,
            });
            setMessage("Verification email sent successfully ✅");

        } catch (error) {
            setMessage("Something went wrong ❌");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100">
            <div className="card shadow-lg p-4" style={{ maxWidth: "450px", width: "100%" }}>

                <div className="text-center">
                    <h3 className="mb-2">Verify Your Email </h3>
                    <p className="text-muted mb-1">Email to be verified:</p>
                    <h6 className="text-primary">{email}</h6>
                </div>

                {message && (
                    <div className="alert alert-info text-center mt-3">
                        {message}
                    </div>
                )}

                <div className="d-grid gap-2 mt-3">
                    <button
                        className="btn btn-primary"
                        onClick={handleVerifyEmail}
                        disabled={loading}
                    >
                        {loading ? "Sending..." : "Verify Email"}
                    </button>

                    <button
                        className="btn btn-outline-secondary"
                        onClick={() => navigate("/login")}
                    >
                        Back to Login
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Verifyemail;
