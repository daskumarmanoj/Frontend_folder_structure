import { Route } from "react-router-dom";
import AdminLoginPage from "../admin/pages/AdminLoginPage";
import AdminLayout from "../layout/AdminLayout";
import ProtectedRoute from "./protected.route";
import AdminDashboard from "../admin/pages/AdminDashboard";


const AdminRoutes = (
  <Route path="/admin">

    {/* Public Route */}
    <Route
      index
      element={<AdminLoginPage />}
    />

    {/* Protected Routes */}
    <Route element={<ProtectedRoute />}>
      <Route element={<AdminLayout />}>

        {/* Dashboard */}
        <Route
          path="dashboard"
          element={<AdminDashboard />}
        />

      </Route>
    </Route>
  </Route>
);

export default AdminRoutes;