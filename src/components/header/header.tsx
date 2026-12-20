import style from "../header/header.module.css"
import { Link } from "react-router-dom"
import imglogo from "../../assets/gamelogo.png"
import { useState } from "react"
import Login from "../../pages/login"

export default function Header() {
  const [modalAberto,setmodalAberto]=useState(false);
    return(

<>
<header className={style.heardercontainer}>
    <div className={style.heardercontainerdiv1}>
   <nav className={style.heardercontainerdiv1nav}>
  <ul className={style.heardercontainerdiv1navul}>
    <li className={style.heardercontainerdiv1navli}><Link  to="/">GAMES RETRO</Link></li>
    <li className={style.heardercontainerdiv1navli}><Link to="/sobre">ARQUIVO</Link></li>
    <li className={style.heardercontainerdiv1navli}><Link to="/contato">COLEÇÕES</Link></li>
        <li className={style.heardercontainerdiv1navli}><Link to="/contato">COMUNIDADE</Link></li>
  </ul>
</nav>
<p className={style.heardercontainerdiv1h1}> FEITO PARA JOGAR DE NOVO.  ✧</p>
    </div>
    <div className={style.heardercontainerdiv2}>
        <Link className={style.heardercontainerdiv2linklogo} to="/"> <img className={style.heardercontainerdiv2linklogoimg}  src={imglogo} alt="" /> <span className={style.heardercontainerdiv2linklogospan} > GAMES RETRÔ</span></Link>
        <nav className={style.heardercontainerdiv2nav}>
            <ul>
    <li className={style.heardercontainerdiv2navli}><Link className={style.heardercontainerdiv2navlinkinicio} to="/">Início</Link></li>
    <li className={style.heardercontainerdiv2navli}><Link className={style.heardercontainerdiv2navlinkcatalogo} to="/catalogo">Catálogo / Brechó</Link></li>
    <li className={style.heardercontainerdiv2navli}><button className={style.heardercontainerdiv2navlinkleadboard} onClick={()=> setmodalAberto(true)}>Login</button></li>
  </ul>
        </nav>
        <Link className={style.heardercontainerdiv2butaoanunciar} to="/cadastrar-jogo"> Anunciar jogo +</Link>
        <Link className={style.heardercontainerdiv2botaominhaconta} to="/suaConta" >Cadastre-se</Link>
        <button className={style.heardercontainerdiv2botaocarrinho} >Carrinho  (2)</button>

    </div>

    
</header>

<div>
        {modalAberto && (
          <Login onClose={() => setmodalAberto(false)} />
        )}
      </div>


</>
)}