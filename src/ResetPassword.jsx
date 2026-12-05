
import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { supabase } from "./utils/supabase"
import { Eye, EyeOff } from "lucide-react"
import "./App.css"

function ResetPassword() {

    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const [error, setError] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)
    const [validSession, setValidSession] = useState(false)

    const navigate = useNavigate()

    // Check whether the password recovery session is valid
    useEffect(() => {

        const checkRecoverySession = async () => {

            const { data, error } = await supabase.auth.getSession()

            if (error || !data.session) {
                setError("Your password reset link is invalid or has expired. Please request a new one.")
                return
            }

            setValidSession(true)
        }

        checkRecoverySession()

    }, [])

    // Handle new password submission
    const handleUpdatePassword = async (event) => {

        event.preventDefault()

        setError("")
        setMessage("")

        if (password !== confirmPassword) {
            setError("Passwords do not match.")
            return
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters long.")
            return
        }

        setLoading(true)

        try {

            const { error } = await supabase.auth.updateUser({
                password: password
            })

            if (error) throw error

            setMessage("Your password has been successfully updated!")

            // Sign out after changing password
            await supabase.auth.signOut()

            setTimeout(() => {
                navigate("/")
            }, 2000)

        } catch (error) {

            setError(error.message)

        } finally {

            setLoading(false)

        }
    }

    return (
        <main className="auth-container">

            <h1>Goldora Health</h1>

            <h2>Reset Your Password</h2>

            <p>
                Enter your new password below.
            </p>

            {validSession ? (

                <form onSubmit={handleUpdatePassword}>

                    {/* New Password */}
                    <label>New Password</label>

                    <div className="password-wrapper">

                        <input
                            className="syslab"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter new password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="new-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>

                    </div>

                    {/* Confirm Password */}
                    <label>Confirm New Password</label>

                    <div className="password-wrapper">

                        <input
                            className="syslab"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm new password"
                            value={confirmPassword}
                            onChange={(event) => setConfirmPassword(event.target.value)}
                            autoComplete="new-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                        >
                            {showConfirmPassword
                                ? <EyeOff size={19} />
                                : <Eye size={19} />}
                        </button>

                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Updating..." : "Update Password"}
                    </button>

                </form>

            ) : (
                !error && <p>Checking password reset link...</p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {message && (
                <p className="success-message">{message}</p>
            )}

            {!validSession && error && (
                <Link to="/forgot-password">
                    Request another reset link
                </Link>
            )}

        </main>
    )
}

export default ResetPassword
