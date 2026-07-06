import { Routes, Route, Navigate } from "react-router-dom";
import Signin from "../pages/signin/Signin";
import SignUp from "../pages/signup/SignUp";
import Home from "../pages/home/Home";
import { useNavigate } from "react-router-dom";
import ProtectedRoute from "../components/protected-route/ProtectedRoute";

function RouteComp() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/signin" />} />

            <Route path="/signin" element={< Signin />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/home" element={<ProtectedRoute>
                <Home />
            </ProtectedRoute>} />
            <Route path="/error" element={<h1>Page not found</h1>} />

        </Routes>
    )
}
export default RouteComp;