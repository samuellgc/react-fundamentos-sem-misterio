import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "./layouts/AppLayout";
import Home from "./pages/Home";
import Componentizacao from "./pages/Componentization";
import VirtualDOM from "./pages/VirtualDom";
import EstadoEventos from "./pages/StateEvents";
import Reconciliation from "./pages/Reconciliation";
import Fiber from "./pages/Fiber";
import Hooks from "./pages/Hooks";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/componentizacao", element: <Componentizacao /> },
        { path: "/estado-eventos", element: <EstadoEventos /> },
        { path: "/virtual-dom", element: <VirtualDOM /> },
        { path: "/reconciliation", element: <Reconciliation /> },
        { path: "/fiber", element: <Fiber /> },
        { path: "/hooks", element: <Hooks /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
