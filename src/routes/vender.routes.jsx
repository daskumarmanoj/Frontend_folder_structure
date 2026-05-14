import { Route } from "react-router-dom";
import ProtectedRoute from "./protected.route";
import VenderLoginPage from "../vender/pages/VenderLoginPage";
import VenderLayout from "../layout/VenderLayout";
import VenderDashboard from "../vender/pages/VenderDashboard";


const VenderRoutes = (
  <Route path="/vender">

    {/* Public Route */}
    <Route
      index
      element={<VenderLoginPage />}
    />

    {/* Protected Routes */}
    <Route element={<ProtectedRoute />}>
      <Route element={<VenderLayout />}>

        {/* Dashboard */}
        <Route
          path="dashboard"
          element={<VenderDashboard />}
        />
      </Route>
    </Route>
  </Route>
);

export default VenderRoutes;