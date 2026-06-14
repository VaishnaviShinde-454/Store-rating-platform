import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AddStore from "./pages/AddStore";

import ProtectedRoute
from "./components/ProtectedRoute";

import MainLayout
from "./layouts/MainLayout";

function App() {

  return (

    <BrowserRouter>

      <MainLayout>

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/signup"
            element={<Signup />}
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-store"
            element={
              <ProtectedRoute>
                <AddStore />
              </ProtectedRoute>
            }
          />

        </Routes>

      </MainLayout>

    </BrowserRouter>
  );
}

export default App;