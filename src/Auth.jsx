
import { useState } from "react"
import { supabase } from "./utils/supabase"
import { Eye, EyeOff } from "lucide-react"
import "./App.css"
import { Link } from "react-router-dom"


function Auth() {
    // Store the values entered by the user
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    // Decide whether the form is for login or registration
    const [isLogin, setIsLogin] = useState(true)

    // Store messages and loading status
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)

    // Handle form submission
    const handleAuth = async (event) => {
        event.preventDefault()

        setError("")
        setMessage("")
        setLoading(true)

        try   {
            if (isLogin) {
                // Sign in existing user
                const { error } = await supabase.auth.signInWithPassword({
                        email,
                        password
                    })

                if (error) throw error

            } else {
                // Create a new user account
                if (password !== confirmPassword) {
                        setError("Passwords do not match.")
                        return
                    }
                const { data, error } = await supabase.auth.signUp({
                        email,
                        password,
                        options: {
                            emailRedirectTo: window.location.origin
                        }
                    })

                if (error) throw error

                if (!data.session) {
                    setMessage(
                        "Account created! Please check your email to confirm your account."
                    )
                }
            }
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="auth-container">
            <h1>Goldora Health</h1>

            <h2>
                {isLogin ? "Welcome Back" : "Create Your Account"}
            </h2>

            <p>
                {isLogin
                    ? "Sign in to access your health readings."
                    : "Register to start monitoring your health."}
            </p>

            <form onSubmit={handleAuth}>
                <label>Email Address</label>
                    <input
                    className="syslab"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                />
                                
                
                    {/* Password field */}
                <label>Password</label>
                <div className="password-wrapper">
                    <input
                        className="syslab"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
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
                
                    {isLogin && (
                    <div className="forgot-password">
                        <Link to="/forgot-password">
                            Forgot password?
                        </Link>
                    </div>
                )}


                {/* Confirm Password - only shown during registration */}
                {!isLogin && (
                    <>
                        <label>Confirm Password</label>

                        <div className="password-wrapper">
                            <input
                                className="syslab"
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(event) =>setConfirmPassword(event.target.value)}
                                autoComplete="new-password"
                                required
                            />

                            <button
                                type="button" className="password-toggle"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                            >
                                {showConfirmPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />}
                            </button>
                        </div>
                    </>
                )}

                <button type="submit" disabled={loading}>
                    {loading
                        ? "Please wait..."
                        : isLogin
                            ? "Sign In"
                            : "Create Account"}
                </button>
            </form>




            {error && <p className="error-message">{error}</p>}
            {message && <p className="success-message">{message}</p>}

            <p>
                {isLogin
                    ? "Don't have an account?"
                    : "Already have an account?"}

                <button
                    type="button"
                    className="auth-toggle"
                    onClick={() => {
                    setIsLogin(!isLogin)
                    setError("")
                    setMessage("")
                    setPassword("")
                    setConfirmPassword("")
                    setShowPassword(false)
                    setShowConfirmPassword(false)
                }}
                >
                    {isLogin ? "Sign Up" : "Sign In"}
                </button>
            </p>
        </main>
    )
}

export default Auth
