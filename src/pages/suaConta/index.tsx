import FOOTER from "../../components/footer/footer";
import Header from "../../components/header/header";
import style from "../suaConta/index.module.css";
import imglogo from "../../assets/imagemhome.png";
import { useState } from "react";
export default function suaCONTA() {
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [apelido, setApelido] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");

  async function lidarComEnvio(evento: React.FormEvent) {
  evento.preventDefault();

  // Verifica se as duas senhas são iguais
  if (senha !== confirmarSenha) {
    alert("As senhas não coincidem!");
    return;
  }

  // Monta o pacote com todos os dados
  const novoUsuario = {
    nomeCompleto,
    apelido,
    telefone,
    email,
    senha,
    cidade,
    estado,
  };

  try {
    const resposta = await fetch("http://localhost:3001/usuarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(novoUsuario),
    });

    if (resposta.ok) {
      alert("Usuário cadastrado com sucesso!");
      // Limpa todos os campos do formulário
      setNomeCompleto("");
      setApelido("");
      setTelefone("");
      setEmail("");
      setSenha("");
      setConfirmarSenha("");
      setCidade("");
      setEstado("");
    }
  } catch (erro) {
    console.error("Erro ao cadastrar:", erro);
  }
}

  return (
    <>
      <Header />

      <main className={style.containerMain}>
        {/* DIV ESQUERDA: Textos, imagem e card verde */}
        <div className={style.containerMainDivEsquerda}>
          <p className={style.containerMainDivEsquerdaTag}>
            SUA PRÓXIMA FASE COMEÇA AQUI
          </p>
          <h1 className={style.containerMainDivEsquerdaTitulo}>
            Boas memórias.
            <br />
            Novas conexões.
          </h1>
          <p className={style.containerMainDivEsquerdaSubtitulo}>
            Entre para uma comunidade que cuida dos clássicos
            <br />e encontra novas histórias em cada cartucho.
          </p>

          <div className={style.containerMainDivEsquerdaImagemBox}>
            <img
              src={imglogo}
              alt="Monitor retrô com jogo clássico e controle"
              className={style.containerMainDivEsquerdaImagem}
            />
          </div>

          <div className={style.containerMainDivEsquerdaCardVerde}>
            <p className={style.containerMainDivEsquerdaCardVerdeTag}>
              COMPRE. ALUGUE. COMPARTILHE.
            </p>
            <p className={style.containerMainDivEsquerdaCardVerdeTexto}>
              Não é só sobre jogos. É sobre voltar
              <br />a sentir aquela primeira partida.
            </p>
          </div>
        </div>

        {/* DIV DIREITA: Formulário em estilo de janela */}
        <div className={style.containerMainDivDireita}>
          <div className={style.containerMainDivDireitaHeader}>
            <span className={style.containerMainDivDireitaHeaderDot} />
            <span className={style.containerMainDivDireitaHeaderNome}>
              player_novo.exe
            </span>
          </div>
          {/* #######################################FORMULÁRIO   */}

          <form
            onSubmit={lidarComEnvio}
            className={style.containerMainDivDireitaForm}
          >
            <h2 className={style.containerMainDivDireitaFormTitulo}>
              Seu lugar na próxima fase.
            </h2>
            <p className={style.containerMainDivDireitaFormSubtitulo}>
              Crie seu perfil para comprar, alugar e anunciar.
            </p>

            {/* Abas / Botões superiores */}
            <div className={style.containerMainDivDireitaFormTabs}>
              <button
                type="button"
                className={style.containerMainDivDireitaFormTabAtiva}
              >
                Criar conta
              </button>
              <button
                type="button"
                className={style.containerMainDivDireitaFormTabInativa}
              >
                Já tenho conta
              </button>
            </div>

            {/* Nome completo */}
            <div className={style.containerMainDivDireitaFormCampo}>
              <label
                htmlFor="nomeCompleto"
                className={style.containerMainDivDireitaFormLabel}
              >
                Nome completo *
              </label>
              <input
                id="nomeCompleto"
                name="nomeCompleto"
                type="text"
                placeholder="Como você se chama?"
                className={style.containerMainDivDireitaFormInput}
                value={nomeCompleto}
                onChange={(e) => setNomeCompleto(e.target.value)}
              />
            </div>

            {/* Nome de jogador + Telefone */}
            <div className={style.containerMainDivDireitaFormRow}>
              <div className={style.containerMainDivDireitaFormCampo}>
                <label
                  htmlFor="nomeJogador"
                  className={style.containerMainDivDireitaFormLabel}
                >
                  Nome de jogador *
                </label>
                <input
                  id="nomeJogador"
                  name="nomeJogador"
                  type="text"
                  placeholder="@seu.apelido"
                  className={style.containerMainDivDireitaFormInput}
                  value={apelido}
                  onChange={(e) => setApelido(e.target.value)}
                />
              </div>

              <div className={style.containerMainDivDireitaFormCampo}>
                <label
                  htmlFor="telefone"
                  className={style.containerMainDivDireitaFormLabel}
                >
                  Telefone
                </label>
                <input
                  id="telefone"
                  name="telefone"
                  type="text"
                  placeholder="(00) 00000-0000"
                  className={style.containerMainDivDireitaFormInput}
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                />
              </div>
            </div>

            {/* E-mail */}
            <div className={style.containerMainDivDireitaFormCampo}>
              <label
                htmlFor="email"
                className={style.containerMainDivDireitaFormLabel}
              >
                E-mail *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="voce@exemplo.com"
                className={style.containerMainDivDireitaFormInput}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Senha + Confirmar senha */}
            <div className={style.containerMainDivDireitaFormRow}>
              <div className={style.containerMainDivDireitaFormCampo}>
                <label
                  htmlFor="senha"
                  className={style.containerMainDivDireitaFormLabel}
                >
                  Senha *
                </label>
                <input
                  id="senha"
                  name="senha"
                  type="password"
                  placeholder="Crie uma senha"
                  className={style.containerMainDivDireitaFormInput}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                />
              </div>

              <div className={style.containerMainDivDireitaFormCampo}>
                <label
                  htmlFor="confirmarSenha"
                  className={style.containerMainDivDireitaFormLabel}
                >
                  Confirmar senha *
                </label>
                <input
                  id="confirmarSenha"
                  name="confirmarSenha"
                  type="password"
                  placeholder="Repita sua senha"
                  className={style.containerMainDivDireitaFormInput}
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)}
                />
              </div>
            </div>

            <p className={style.containerMainDivDireitaFormHint}>
              Use pelo menos 8 caracteres, uma letra e um número.
            </p>

            {/* Cidade + Estado */}
            <div className={style.containerMainDivDireitaFormRow}>
              <div className={style.containerMainDivDireitaFormCampo}>
                <label
                  htmlFor="cidade"
                  className={style.containerMainDivDireitaFormLabel}
                >
                  Cidade
                </label>
                <input
                  id="cidade"
                  name="cidade"
                  type="text"
                  placeholder="Ex.: São Paulo"
                  className={style.containerMainDivDireitaFormInput}
                  value={cidade}
                  onChange={(e) => setCidade(e.target.value)}
                />
              </div>

              <div className={style.containerMainDivDireitaFormCampo}>
                <label
                  htmlFor="estado"
                  className={style.containerMainDivDireitaFormLabel}
                >
                  Estado
                </label>
                <select
                  value={estado}
                  onChange={(e) => setEstado(e.target.value)}
                >
                  <option value="">Selecione o estado</option>
                  <option value="AC">Acre</option>
                  <option value="AL">Alagoas</option>
                  <option value="AP">Amapá</option>
                  <option value="AM">Amazonas</option>
                  <option value="BA">Bahia</option>
                  <option value="CE">Ceará</option>
                  <option value="DF">Distrito Federal</option>
                  <option value="ES">Espírito Santo</option>
                  <option value="GO">Goiás</option>
                  <option value="MA">Maranhão</option>
                  <option value="MT">Mato Grosso</option>
                  <option value="MS">Mato Grosso do Sul</option>
                  <option value="MG">Minas Gerais</option>
                  <option value="PA">Pará</option>
                  <option value="PB">Paraíba</option>
                  <option value="PR">Paraná</option>
                  <option value="PE">Pernambuco</option>
                  <option value="PI">Piauí</option>
                  <option value="RJ">Rio de Janeiro</option>
                  <option value="RN">Rio Grande do Norte</option>
                  <option value="RS">Rio Grande do Sul</option>
                  <option value="RO">Rondônia</option>
                  <option value="RR">Roraima</option>
                  <option value="SC">Santa Catarina</option>
                  <option value="SP">São Paulo</option>
                  <option value="SE">Sergipe</option>
                  <option value="TO">Tocantins</option>

                  <option value="" disabled>
                    Selecione
                  </option>
                </select>
              </div>
            </div>

            {/* Checkbox termos */}
            <label className={style.containerMainDivDireitaFormCheck}>
              <input type="checkbox" />
              <span>
                Li e aceito os Termos de uso e a Política de privacidade.
              </span>
            </label>

            {/* Botão principal */}
            <button
              type="submit"
              className={style.containerMainDivDireitaFormBtnSubmit}
            >
              Criar minha conta ↗
            </button>

            <p className={style.containerMainDivDireitaFormRodape}>
              Seus dados ficam seguros. Sua nostalgia, em boas mãos.
            </p>
          </form>
        </div>
      </main>

      <FOOTER />
    </>
  );
}
