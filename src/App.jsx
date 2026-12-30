// Import Layout
import MasterLayout from "./components/layout/MasterLayout";
import SimpleLayout from "./components/layout/SimpleLayout";

// Imports From React
import { Routes, Route } from "react-router";

// Import Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import CourseDetails from "./pages/CourseDetails";
import Users from "./pages/Users";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import Products from "./pages/Products";
function App() {
  return (
    <>
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/products" element={<Products />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/users" element={<Users />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route path="/login" element={<Login />} />
        </Route>

        <Route element={<SimpleLayout />}>
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
