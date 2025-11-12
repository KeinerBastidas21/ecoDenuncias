import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListadoFuncionario from "../pages/adminFuncionario/listadoFuncionario.jsx";
import RolesPermisosFuncionario from "../pages/adminFuncionario/rolesPermisosFuncionario.jsx";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/listaFuncionario/" element={<ListadoFuncionario />} />
        <Route path="/rolesPermisos/" element={<RolesPermisosFuncionario />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;