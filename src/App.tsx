import { Signup } from "./components/auth/signup"; 
import { Provider } from "react-redux";
import { store } from "./state/store";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthStateListener } from "./components/auth/authStateListener";
import { AuthRoute } from "./components/nav/authRoute";
import { Login } from "./components/auth/login";
import { ProtectedRoute } from "./components/nav/protectedRoute";
import { Layout } from "./components/layout/layout";
import { Portfolio } from "./components/portfolio/portfolio";

export const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <AuthStateListener />
        <Routes>
            {/* Authentication Routes - redirect to dashboard if already authenticated */}
            <Route
                path="/login"
                element={
                    <AuthRoute>
                      <Login />
                    </AuthRoute>
                }
            />
            <Route
                path="/signup"
                element={
                    <AuthRoute>
                      <Signup />
                    </AuthRoute>
                }
            />
            <Route
                path="/portfolio"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <Portfolio/>
                        </Layout>
                    </ProtectedRoute>

                }
            />
            <Route
                path="/"
                element={
                    <Navigate to="/signup" replace/>
                }
            />
            <Route
                path="*"
                element={
                    <Navigate to="/login" replace/>
                }
            />

        </Routes>
      </Router>
    </Provider>
  )
}