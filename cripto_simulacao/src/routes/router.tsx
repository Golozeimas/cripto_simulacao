import { createBrowserRouter } from "react-router-dom";
import { Home }  from "../pages/home/Home";
import { Detail } from "../pages/detail/Detail";
import Erro404 from "../pages/error/Erro404";
import Layout from "../components/Layout/Layout";

export const router = createBrowserRouter([
    {
        element: <Layout/>,
        children:[
            {
                path:"/",
                element: <Home/>
            },
            {
                path:"/detail/:cripto",
                element: <Detail/>
            },
            {
                path:"*",
                element: <Erro404/>
            }
        ]
    }
])