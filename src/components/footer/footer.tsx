
import style from './Footer.module.css';
import imgfooter from '../../assets/gamelogo.png'
export default function FOOTER() {
  return (
    <footer className={style.footerContainer}>
      {/* Div 1 (Superior - onde entrará o border-bottom no CSS) */}
      <div className={style.footerContainerDiv1}>
        
        {/* Div Interna Esquerda: Logo, Título e Subtítulo */}
        <div className={style.footerContainerDiv1Esq}>
          <div className={style.footerContainerDiv1EsqMarca}>
            <img 
              src={imgfooter} 
              alt="Logo Games Retrô" 
              className={style.footerContainerDiv1EsqMarcaLogo} 
            />
            <h2 className={style.footerContainerDiv1EsqMarcaTitulo}>
              Games Retrô
            </h2>
          </div>
          <p className={style.footerContainerDiv1EsqSubtitulo}>
            Novas histórias para os seus clássicos.
          </p>
        </div>

        {/* Div Interna Direita: Navegação e Frase */}
        <div className={style.footerContainerDiv1Dir}>
          <nav className={style.footerContainerDiv1DirNav}>
            <ul className={style.footerContainerDiv1DirNavLista}>
              <li className={style.footerContainerDiv1DirNavListaItem}>
                <a href="/explorar" className={style.footerContainerDiv1DirNavListaItemLink}>
                  Explorar o brechó
                </a>
              </li>
              <li className={style.footerContainerDiv1DirNavListaItem}>
                <a href="/anunciar" className={style.footerContainerDiv1DirNavListaItemLink}>
                  Anunciar um jogo
                </a>
              </li>
              <li className={style.footerContainerDiv1DirNavListaItem}>
                <a href="/conta" className={style.footerContainerDiv1DirNavListaItemLink}>
                  Sua conta
                </a>
              </li>
            </ul>
          </nav>
          <p className={style.footerContainerDiv1DirFrase}>
            Comprar, alugar, cuidar e passar adiante. ♡
          </p>
        </div>

      </div>

      {/* Div 2 (Inferior - Copyright e Termos) */}
      <div className={style.footerContainerDiv2}>
        <p className={style.footerContainerDiv2Copyright}>
          © 2026 Games Retrô - Uma nova fase para a nostalgia.
        </p>
        <p className={style.footerContainerDiv2Termos}>
          <a href="/privacidade" className={style.footerContainerDiv2TermosLink}>
            PRIVACIDADE
          </a>
          {" / "}
          <a href="/termos" className={style.footerContainerDiv2TermosLink}>
            TERMOS DE USO
          </a>
        </p>
      </div>
    </footer>
  );
}