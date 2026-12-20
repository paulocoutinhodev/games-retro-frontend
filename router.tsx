import {createBrowserRouter} from "react-router-dom";

import Home from "./src/pages/home";
import CadastrarJogo from "./src/pages/cadastrar_jogo";
import Carrinho from "./src/pages/carrinho";
import Catalogo from "./src/pages/catalogo";
import Confirmacao from "./src/pages/confirmacao";
import SuaConta from "./src/pages/suaConta";
import Login from "./src/pages/login";

const  router = createBrowserRouter([
    {
        path:"/",
        element:<Home/>
    },
    {
        path:"/cadastrar-jogo",
        element:<CadastrarJogo/>
    },
    {
        path:"/carrinho",
        element:<Carrinho/>
    },
    {
        path:"/catalogo",
        element:<Catalogo/>
    },
    {
        path:"/confirmacao",
        element:<Confirmacao/>
    },
    {
        path:"/suaCONTA",
        element:<SuaConta/>
    },
    {
        path:"/login",
        element:<Login/>
    }
    
])

export default router;