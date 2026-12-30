
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import CollegeNetwork from "./components/CollegeNetwork";
import JoinCampusly from "./components/JoinCampusly";
import Footer from "./components/Footer";
import Register from "./components/Register";
import LoginPage from "./components/Login";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import StudentSearch from "./pages/StudentSearch";
import SavedPosts from "./pages/SavedPosts";
import Notifications from "./pages/Notifications";

import CreateStudyGroup from "./pages/CreateStudyGroup";
import StudyGroups from "./pages/StudyGroups";
import StudyGroupDetails from "./pages/StudyGroupDetails";
import EditStudyGroup from "./pages/EditStudyGroup";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

// Campusly landing page.
function Home() {
    return (
        <div>
            <Header />
            <Hero />
            <Features />
            <CollegeNetwork />
            <JoinCampusly />
            <Footer />
        </div>
    );
}

// Application routes.
function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<LoginPage />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/search"
                element={
                    <ProtectedRoute>
                        <StudentSearch />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/saved-posts"
                element={
                    <ProtectedRoute>
                        <SavedPosts />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/notifications"
                element={
                    <ProtectedRoute>
                        <Notifications />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/study-groups"
                element={
                    <ProtectedRoute>
                        <StudyGroups />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/study-groups/create"
                element={
                    <ProtectedRoute>
                        <CreateStudyGroup />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/study-groups/:groupId"
                element={
                    <ProtectedRoute>
                        <StudyGroupDetails />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/study-groups/:groupId/edit"
                element={
                    <ProtectedRoute>
                        <EditStudyGroup />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}

export default App;
