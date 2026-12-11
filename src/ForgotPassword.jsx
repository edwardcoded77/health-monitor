
import { useState } from "react"
import { Link } from "react-router-dom"
import { supabase } from "./utils/supabase"
import "./App.css"

function ForgotPassword() {

    const [email, setEmail] = useState("")
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)

    const handleResetPassword = async (event) => {
        event.preventDefault()

        setError("")
        setMessage("")
        setLoading(true)

        try {
            const { error } = await supabase.auth.resetPasswordForEmail(
                email,
                {
                    redirectTo: `${window.location.origin}/reset-password`
                }
            )

            if (error) throw error

            setMessage(
                "Password reset link sent. Please check your email."
            )

        } catch (error) {
            setError(error.message)

        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="auth-container">

            <h1>Goldora Health</h1>

            <h2>Forgot Password?</h2>

            <p>
                Enter your registered email address and
                we'll send you a link to reset your password.
            </p>

            <form onSubmit={handleResetPassword}>

                <label>Email Address</label>

                <input
                    className="syslab"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Sending..." : "Send Reset Link"}
                </button>

            </form>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {message && (
                <p className="success-message">{message}</p>
            )}

            <p>
                Remember your password?{" "}
                <Link to="/" className="auth-toggle">
                    Sign In
                </Link>
            </p>

        </main>
    )
}

export default ForgotPassword
