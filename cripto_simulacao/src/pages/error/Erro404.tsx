import { Link } from "react-router-dom"

function Erro404(){

    return(
        <div>
            <h1> Erro 404, página não encotrada !</h1>
            <Link to={"/"}>Clique para ir para a home</Link>
        </div>
    )
}

export default Erro404