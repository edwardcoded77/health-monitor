
import { useState, useEffect } from "react"
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom"

import Dashboard from "./Dashboard"
import Auth from "./Auth"
import ForgotPassword from "./ForgotPassword"
import ResetPassword from "./ResetPassword"
import { supabase } from "./utils/supabase"

import "./App.css"
import "@picocss/pico"

function App() {

    const [session, setSession] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        // Check whether a user is already signed in
        const checkSession = async () => {
            try {
                const { data, error } = await supabase.auth.getSession()

                if (error) throw error

                setSession(data?.session ?? null)

            } catch (error) {
                console.error("Session error:", error.message)
                setSession(null)

            } finally {
                setLoading(false)
            }
        }

        checkSession()

        // Listen for sign-in and sign-out events
        const {
            data: { subscription }
        } = supabase.auth.onAuthStateChange((event, session) => {
            setSession(session)
        })

        // Clean up the listener
        return () => subscription.unsubscribe()

    }, [])

    if (loading) {
        return <p>Loading Goldora Health...</p>
    }

    return (
        <BrowserRouter>
            <Routes>

                {/* Login page */}
                <Route
                    path="/"
                    element={
                        session
                            ? <Navigate to="/dashboard" replace />
                            : <Auth />
                    }
                />

                {/* Forgot password page */}
                <Route
                    path="/forgot-password"
                    element={
                        session
                            ? <Navigate to="/dashboard" replace />
                            : <ForgotPassword />
                    }
                />

                {/* Reset password page */}
                <Route
                    path="/reset-password"
                    element={<ResetPassword />}
                />

                {/* Dashboard */}
                <Route
                    path="/dashboard"
                    element={
                        session ? (
                            <>
                                <div className="user-header">
                                    <span>
                                        Signed in as: {session.user.email}
                                    </span>

                                    <button
                                        onClick={() => supabase.auth.signOut()}
                                    >
                                        Sign Out
                                    </button>
                                </div>

                                <Dashboard />
                            </>
                        ) : (
                            <Navigate to="/" replace />
                        )
                    }
                />

                {/* Unknown routes */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </BrowserRouter>
    )
}

export default App
