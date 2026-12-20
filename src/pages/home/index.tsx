import { useMemo } from "react";
import { Link } from "react-router-dom";
import FOOTER from "../../components/footer/footer";
import Header from "../../components/header/header";
import CardJogos from "../../components/cards_jogos/cards_jogos";
import jogos from "../../components/cards_jogos/Jogos/jogos.json";
import styles from "../../pages/home/index.module.css";
import imghome from "../../assets/imagemhome.png";

export default function HOME() {
  // Sorteia 4 jogos aleatórios apenas uma vez quando a página carrega
  const jogosEmDestaque = useMemo(() => {
    const copia = [...jogos];
    copia.sort(() => Math.random() - 0.5);
    return copia.slice(0, 4);
  }, []);

  return (
    <>
      <Header />
      <main className={styles.ContainerMain}>
        {/* DIV 1: Hero */}
        <div className={styles.ContainerMainDiv1}>
          {/* Esquerda: Textos e Botões */}
          <div className={styles.ContainerMainDiv1DivEsquerda}>
            <span className={styles.ContainerMainDiv1DivEsquerdaBadge}>
              ● NOSTALGIA EM ÓTIMO ESTADO
            </span>

            <h1 className={styles.ContainerMainDiv1DivEsquerdaTitulo}>
              Seu próximo clássico está aqui.
            </h1>

            <p className={styles.ContainerMainDiv1DivEsquerdaSubtitulo}>
              Compre, alugue ou dê uma nova fase aos seus jogos. Um brechó feito
              por quem também assoprou cartucho.
            </p>

            <div className={styles.ContainerMainDiv1DivEsquerdaBotoes}>
              <Link
                to="/catalogo"
                className={styles.ContainerMainDiv1DivEsquerdaBotoesAzul}
              >
                Explorar o brechó ↗
              </Link>
              <Link
                to="/cadastrar-jogo"
                className={styles.ContainerMainDiv1DivEsquerdaBotoesBranco}
              >
                Quero anunciar
              </Link>
            </div>

            <p className={styles.ContainerMainDiv1DivEsquerdaConsoles}>
              NES • SNES • MEGA DRIVE • PS1
            </p>
          </div>

          {/* Direita: Imagem */}
          <div className={styles.ContainerMainDiv1DivDireita}>
            <img
              src={imghome}
              alt="Computador retrô rodando jogo clássico"
              className={styles.ContainerMainDiv1DivDireitaImg}
            />
          </div>
        </div>

        {/* DIV 2: Prateleira (4 jogos aleatórios) */}
        <div className={styles.ContainerMainDiv2}>
          <div className={styles.ContainerMainDiv2Topo}>
            <div className={styles.ContainerMainDiv2TopoTextos}>
              <span className={styles.ContainerMainDiv2TopoSpan}>
                SELECIONADOS A DEDO
              </span>
              <h2 className={styles.ContainerMainDiv2TopoTitulo}>
                Direto da nossa prateleira.
              </h2>
            </div>

            <Link to="/catalogo" className={styles.ContainerMainDiv2TopoLink}>
              Ver todos os jogos ↗
            </Link>
          </div>

          <div className={styles.ContainerMainDiv2Jogos}>
            {jogosEmDestaque.map((item) => (
              <CardJogos key={item.titulo} obj={item} />
            ))}
          </div>
        </div>

        {/* DIV 3: Ranking da comunidade (janelinha) */}
        <div className={styles.ContainerMainDiv3}>
          <div className={styles.ContainerMainDiv3Interno}>
            <div className={styles.ContainerMainDiv3Esquerda}>
              <span className={styles.ContainerMainDiv3EsquerdaSpan}>
                COMUNIDADE · RANKING
              </span>
              <h2 className={styles.ContainerMainDiv3EsquerdaTitulo}>
                O ranking de quem mantém o jogo vivo.
              </h2>
              <p className={styles.ContainerMainDiv3EsquerdaP}>
                Cada compra e aluguel soma pontos. A nostalgia é ainda melhor em
                comunidade.
              </p>
              <span className={styles.ContainerMainDiv3EsquerdaRodape}>
                LEADERBOARD / EM BREVE
              </span>
            </div>

            <div className={styles.ContainerMainDiv3Direita}>
              <div className={styles.ContainerMainDiv3DireitaJanela}>
                <div className={styles.ContainerMainDiv3DireitaJanelaTopo}>
                  <span
                    className={styles.ContainerMainDiv3DireitaJanelaTituloBarra}
                  >
                    ranking_jogadores.exe
                  </span>
                </div>

                <div className={styles.ContainerMainDiv3DireitaJanelaConteudo}>
                  <div className={styles.ContainerMainDiv3DireitaCabecalho}>
                    <span>POS.</span>
                    <span>JOGADOR</span>
                    <span>TÍTULO</span>
                    <span>PONTOS</span>
                  </div>

                  {/* Estrutura pronta para conectar os dados reais depois */}
                  <div
                    className={`${styles.ContainerMainDiv3DireitaLinha} ${styles.ContainerMainDiv3DireitaLinhaDestaque}`}
                  >
                    <span>01</span>
                    <strong>@pixel.marina</strong>
                    <span>Guardião dos 16-bits</span>
                    <strong>2.540</strong>
                  </div>

                  <div className={styles.ContainerMainDiv3DireitaLinha}>
                    <span>02</span>
                    <strong>@luizplayer1</strong>
                    <span>Caçador de clássicos</span>
                    <strong>2.380</strong>
                  </div>

                  <div className={styles.ContainerMainDiv3DireitaLinha}>
                    <span>03</span>
                    <strong>@ana.retrogamer</strong>
                    <span>Lenda do cartucho</span>
                    <strong>2.210</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DIV 4: Banner rosa (CTA Final) */}
        <div className={styles.ContainerMainDiv4}>
          <div className={styles.ContainerMainDiv4Banner}>
            <div className={styles.ContainerMainDiv4BannerTextos}>
              <span className={styles.ContainerMainDiv4BannerSpan}>
                UM NOVO CAPÍTULO PARA AQUELE CLÁSSICO
              </span>
              <h2 className={styles.ContainerMainDiv4BannerTitulo}>
                Tem um clássico parado por aí?
              </h2>
              <p className={styles.ContainerMainDiv4BannerP}>
                Anuncie, venda ou alugue. Sua coleção pode fazer a alegria de
                alguém.
              </p>
            </div>

            <Link
              to="/cadastrar-jogo"
              className={styles.ContainerMainDiv4BannerBotao}
            >
              Cadastrar meu primeiro jogo →
            </Link>
          </div>
        </div>
      </main>
      <FOOTER />
    </>
  );
}
