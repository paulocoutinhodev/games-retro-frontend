import { useState } from "react";
import style from "./index.module.css";

import FOOTER from "../../components/footer/footer";
import Header from "../../components/header/header";
import CardJogos from "../../components/cards_jogos/cards_jogos";
import jogos from "../../components/cards_jogos/Jogos/jogos.json";

export default function CATALAGO() {
  return (
    <>
      <Header />
      <main className={style.containermain}>
        {/* Div 1: apenas mensagens e títulos */}
        <div className={style.containermaindiv1}>
          <span className={style.containermaindiv1breadcrumb}>
            Início / Catálogo
          </span>
          <h1 className={style.containermaindiv1titulo}>
            Pequenos achados. Grandes memórias.
          </h1>
          <p className={style.containermaindiv1subtitulo}>
            Seu próximo jogo favorito pode estar a um clique.
          </p>
        </div>

        {/* Div 2: pesquisa/ordenação em cima e filtro + jogos embaixo */}
        <div className={style.containermaindiv2}>
          {/* Div de cima: pesquisa e ordenação */}
          <div className={style.containermaindiv2div1}>
            <input
              type="text"
              className={style.containermaindiv2div1pesquisa}
              placeholder="Busque por jogo, console ou vendedor"
            />
            <select className={style.containermaindiv2div1ordenacao}>
              <option value="relevantes">Ordenar: mais relevantes</option>
            </select>
          </div>

          {/* Div de baixo: filtro à esquerda e jogos à direita */}
          <div className={style.containermaindiv2div2}>
            <div className={style.containermaindiv2div2esquerda}>
              <h2 className={style.containermaindiv2div2esquerdatitulo}>
                Filtros
              </h2>
            </div>

            <div className={style.containermaindiv2div2direita}>
              {jogos.map((item) => (
                <CardJogos key={item.titulo} obj={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Div 3: mensagem final */}
        <div className={style.containermaindiv3}>
          <p className={style.containermaindiv3mensagem}>
            Você chegou ao fim dos achados. Por enquanto. :)
          </p>
        </div>
      </main>
      <FOOTER />
    </>
  );
}
