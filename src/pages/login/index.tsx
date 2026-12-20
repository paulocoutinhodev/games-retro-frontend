

import { Link } from "react-router-dom";
import style from "../login/index.module.css";

interface LoginProps {
  onClose: () => void;
}

export default function Login({ onClose }: LoginProps) {
  return (
    <div className={style.containerLogin} onClick={onClose}>
      <div
        className={style.containerLoginJanela}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={style.containerLoginJanelaBarra}>
          <span className={style.containerLoginJanelaBarraTitulo}>
            bem_vindo_de_volta.exe
          </span>
          <button
            type="button"
            className={style.containerLoginJanelaBarraFechar}
            onClick={onClose}
            aria-label="Fechar"
          >
            ×
          </button>
        </div>

        {/* 1ª DIV: Título, subtítulo e os dois botões */}
        <div className={style.containerLoginTopo}>
          <h2 className={style.containerLoginTopoTitulo}>
            Bom ter você de volta.
          </h2>
          <p className={style.containerLoginTopoSubtitulo}>
            Sua coleção e seus clássicos estão esperando.
          </p>

          <div className={style.containerLoginTopoBotoes}>
            <Link
              to="/suaConta"
              className={style.containerLoginTopoBtnCriar}
              onClick={onClose}
            >
              Criar conta
            </Link>
            <button
              type="button"
              className={style.containerLoginTopoBtnTenhoConta}
            >
              Já tenho conta
            </button>
          </div>
        </div>

        {/* 2ª DIV: Formulário, botão Entrar e mensagem embaixo */}
        <div className={style.containerLoginConteudoForm}>
          <form className={style.containerLoginForm}>
            <div className={style.containerLoginFormCampo}>
              <label
                htmlFor="loginEmail"
                className={style.containerLoginFormLabel}
              >
                E-mail
              </label>
              <input
                id="loginEmail"
                name="email"
                type="email"
                placeholder="voce@exemplo.com"
                className={style.containerLoginFormInput}
              />
            </div>

            <div className={style.containerLoginFormCampo}>
              <label
                htmlFor="loginSenha"
                className={style.containerLoginFormLabel}
              >
                Senha
              </label>
              <input
                id="loginSenha"
                name="senha"
                type="password"
                placeholder="Sua senha"
                className={style.containerLoginFormInput}
              />
            </div>

            <p className={style.containerLoginFormDica}>
              Mantenha sua senha em segurança.
            </p>

            <button
              type="submit"
              className={style.containerLoginFormBtnEntrar}
            >
              Entrar ↗
            </button>
          </form>

          <p className={style.containerLoginFormRodape}>
            Ainda não faz parte? Escolha &quot;Criar conta&quot; para começar.
          </p>
        </div>

        {/* 3ª DIV: Card verde */}
        <div className={style.containerLoginCardVerde}>
          <p className={style.containerLoginCardVerdeTag}>
            CONTINUE DE ONDE PAROU
          </p>
          <p className={style.containerLoginCardVerdeTexto}>
            Mais um clássico para a sua história.
          </p>
        </div>
      </div>
    </div>
  );
}
