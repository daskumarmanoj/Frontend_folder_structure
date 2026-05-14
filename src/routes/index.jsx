import { BrowserRouter, Routes } from "react-router-dom";
import AdminRoutes from "./admin.routes";
import UserRoutes from "./user.routes";
import VenderRoutes from "./vender.routes";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {UserRoutes}
        {AdminRoutes}
        {VenderRoutes}
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
