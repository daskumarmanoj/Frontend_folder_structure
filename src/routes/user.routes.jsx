
import { Route } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import HomePage from "../pages/HomePage";







const UserRoutes = (
  <Route path="/" element={<MainLayout />}>
    <Route index element={<HomePage />} />
  </Route>
);

export default UserRoutes;