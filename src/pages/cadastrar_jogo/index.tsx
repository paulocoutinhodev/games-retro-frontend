import FOOTER from "../../components/footer/footer";
import Header from "../../components/header/header";
import style from "../cadastrar_jogo/index.module.css";

export default function CADASTRAR() {
  return (
    <>
      <Header />

      <main className={style.containerMain}>
        {/* DIV 1: Cabeçalho / Mensagem superior */}
        <div className={style.containerMainDiv1}>
          <nav className={style.containerMainDiv1Breadcrumb}>
            Início / Sua coleção / Novo anúncio
          </nav>
          <h1 className={style.containerMainDiv1Titulo}>
            Dê uma nova fase ao seu jogo.
          </h1>
          <p className={style.containerMainDiv1Subtitulo}>
            Capriche nos detalhes. Toda boa história começa com um bom anúncio.
          </p>
        </div>

        {/* DIV 2: Área principal em duas colunas */}
        <div className={style.containerMainDiv2}>
          {/* DIV 2 - ESQUERDA: Formulário + Rodapé com aviso e botões */}
          <div className={style.containerMainDiv2DivEsquerda}>
            <form className={style.containerMainDiv2DivEsquerdaForm}>
              <div className={style.containerMainDiv2DivEsquerdaFormHeader}>
                <span className={style.containerMainDiv2DivEsquerdaFormHeaderDot} />
                <span className={style.containerMainDiv2DivEsquerdaFormHeaderNome}>
                  novo_jogo.form
                </span>
              </div>

              <div className={style.containerMainDiv2DivEsquerdaFormBody}>
                {/* 01 Fotos do jogo (imagem) */}
                <div className={style.containerMainDiv2DivEsquerdaFormSecao}>
                  <h2 className={style.containerMainDiv2DivEsquerdaFormSecaoTitulo}>
                    01 Fotos do jogo
                  </h2>
                  <p className={style.containerMainDiv2DivEsquerdaFormSecaoDesc}>
                    Mostre a frente, o verso e os detalhes da sua mídia.
                  </p>

                  <div className={style.containerMainDiv2DivEsquerdaFormUpload}>
                    <div className={style.containerMainDiv2DivEsquerdaFormUploadInfo}>
                      <span className={style.containerMainDiv2DivEsquerdaFormUploadIcon}>
                        ↑
                      </span>
                      <div>
                        <p className={style.containerMainDiv2DivEsquerdaFormUploadTitulo}>
                          Arraste suas fotos para cá
                        </p>
                        <p className={style.containerMainDiv2DivEsquerdaFormUploadSub}>
                          ou selecione os arquivos no seu computador
                        </p>
                        <p className={style.containerMainDiv2DivEsquerdaFormUploadHint}>
                          JPG ou PNG · Até 5 MB por foto · Máximo de 5 fotos
                        </p>
                      </div>
                    </div>

                    <label className={style.containerMainDiv2DivEsquerdaFormUploadBtn}>
                      Selecionar fotos
                      <input
                        type="file"
                        name="imagem"
                        accept="image/png, image/jpeg"
                        multiple
                        hidden
                      />
                    </label>
                  </div>
                </div>

                {/* 02 Informações do jogo (titulo, console, estado, descricao) */}
                <div className={style.containerMainDiv2DivEsquerdaFormSecao}>
                  <h2 className={style.containerMainDiv2DivEsquerdaFormSecaoTitulo}>
                    02 Informações do jogo
                  </h2>

                  <div className={style.containerMainDiv2DivEsquerdaFormCampo}>
                    <label
                      htmlFor="titulo"
                      className={style.containerMainDiv2DivEsquerdaFormLabel}
                    >
                      Título do jogo *
                    </label>
                    <input
                      id="titulo"
                      name="titulo"
                      type="text"
                      placeholder="Ex.: Super Mario World"
                      className={style.containerMainDiv2DivEsquerdaFormInput}
                    />
                  </div>

                  <div className={style.containerMainDiv2DivEsquerdaFormRow}>
                    <div className={style.containerMainDiv2DivEsquerdaFormCampo}>
                      <label
                        htmlFor="console"
                        className={style.containerMainDiv2DivEsquerdaFormLabel}
                      >
                        Console *
                      </label>
                      <select
                        id="console"
                        name="console"
                        defaultValue=""
                        className={style.containerMainDiv2DivEsquerdaFormSelect}
                      >
                        <option value="" disabled>
                          Selecione o console
                        </option>
                      </select>
                    </div>

                    <div className={style.containerMainDiv2DivEsquerdaFormCampo}>
                      <label
                        htmlFor="estado"
                        className={style.containerMainDiv2DivEsquerdaFormLabel}
                      >
                        Estado de conservação *
                      </label>
                      <select
                        id="estado"
                        name="estado"
                        defaultValue=""
                        className={style.containerMainDiv2DivEsquerdaFormSelect}
                      >
                        <option value="" disabled>
                          Selecione o estado
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className={style.containerMainDiv2DivEsquerdaFormCampo}>
                    <label
                      htmlFor="descricao"
                      className={style.containerMainDiv2DivEsquerdaFormLabel}
                    >
                      Descrição
                    </label>
                    <textarea
                      id="descricao"
                      name="descricao"
                      placeholder="Conte sobre a mídia, a caixa e os sinais de uso..."
                      className={style.containerMainDiv2DivEsquerdaFormTextarea}
                    />
                  </div>
                </div>

                {/* 03 Como você quer anunciar? (precoComprar, precoAluguelDia) */}
                <div className={style.containerMainDiv2DivEsquerdaFormSecao}>
                  <h2 className={style.containerMainDiv2DivEsquerdaFormSecaoTitulo}>
                    03 Como você quer anunciar?
                  </h2>

                  <div className={style.containerMainDiv2DivEsquerdaFormRow}>
                    <div className={style.containerMainDiv2DivEsquerdaFormCampo}>
                      <label className={style.containerMainDiv2DivEsquerdaFormCheck}>
                        <input type="checkbox" defaultChecked />
                        <span>Venda · Valor (R$)</span>
                      </label>
                      <input
                        name="precoComprar"
                        type="text"
                        placeholder="0,00"
                        className={style.containerMainDiv2DivEsquerdaFormInput}
                      />
                    </div>

                    <div className={style.containerMainDiv2DivEsquerdaFormCampo}>
                      <label className={style.containerMainDiv2DivEsquerdaFormCheck}>
                        <input type="checkbox" defaultChecked />
                        <span>Aluguel · Diária (R$)</span>
                      </label>
                      <input
                        name="precoAluguelDia"
                        type="text"
                        placeholder="0,00"
                        className={style.containerMainDiv2DivEsquerdaFormInput}
                      />
                    </div>
                  </div>

                  <p className={style.containerMainDiv2DivEsquerdaFormHint}>
                    Preencha uma ou as duas opções. Campos com * são obrigatórios.
                  </p>
                </div>
              </div>
            </form>

            {/* Rodapé: mensagem à esquerda + botões de ação à direita */}
            <div className={style.containerMainDiv2DivEsquerdaFooter}>
              <p className={style.containerMainDiv2DivEsquerdaFooterMsg}>
                Ao publicar, você concorda com os termos de anúncio.
              </p>
              <div className={style.containerMainDiv2DivEsquerdaFooterAcoes}>
                <button
                  type="button"
                  className={style.containerMainDiv2DivEsquerdaFooterBtnCancelar}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={style.containerMainDiv2DivEsquerdaFooterBtnPublicar}
                >
                  Publicar anúncio ↗
                </button>
              </div>
            </div>
          </div>

          {/* DIV 2 - DIREITA: Card azul + Card verde */}
          <div className={style.containerMainDiv2DivDireita}>
            {/* Card Azul */}
            <div className={style.containerMainDiv2DivDireitaDivAzul}>
              <p className={style.containerMainDiv2DivDireitaDivAzulTag}>
                manual_do_vendedor.txt
              </p>
              <h2 className={style.containerMainDiv2DivDireitaDivAzulTitulo}>
                Bons jogos merecem um bom anúncio.
              </h2>

              <div className={style.containerMainDiv2DivDireitaDivAzulLista}>
                <div className={style.containerMainDiv2DivDireitaDivAzulItem}>
                  <span className={style.containerMainDiv2DivDireitaDivAzulNum}>
                    01
                  </span>
                  <div>
                    <p className={style.containerMainDiv2DivDireitaDivAzulItemTitulo}>
                      Fotos reais, sem filtros.
                    </p>
                    <p className={style.containerMainDiv2DivDireitaDivAzulItemDesc}>
                      Mostre exatamente o que vai enviar.
                    </p>
                  </div>
                </div>

                <div className={style.containerMainDiv2DivDireitaDivAzulItem}>
                  <span className={style.containerMainDiv2DivDireitaDivAzulNum}>
                    02
                  </span>
                  <div>
                    <p className={style.containerMainDiv2DivDireitaDivAzulItemTitulo}>
                      Seja transparente.
                    </p>
                    <p className={style.containerMainDiv2DivDireitaDivAzulItemDesc}>
                      Informe riscos, marcas ou reparos.
                    </p>
                  </div>
                </div>

                <div className={style.containerMainDiv2DivDireitaDivAzulItem}>
                  <span className={style.containerMainDiv2DivDireitaDivAzulNum}>
                    03
                  </span>
                  <div>
                    <p className={style.containerMainDiv2DivDireitaDivAzulItemTitulo}>
                      Teste antes de anunciar.
                    </p>
                    <p className={style.containerMainDiv2DivDireitaDivAzulItemDesc}>
                      Um jogo funcionando vale confiança.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Verde */}
            <div className={style.containerMainDiv2DivDireitaDivVerde}>
              <h3 className={style.containerMainDiv2DivDireitaDivVerdeTitulo}>
                Cuidado também é nostalgia.
              </h3>
              <p className={style.containerMainDiv2DivDireitaDivVerdeDesc}>
                Guarde as mídias longe de umidade e envie tudo bem protegido. ♡
              </p>
            </div>
          </div>
        </div>
      </main>

      <FOOTER />
    </>
  );
}
