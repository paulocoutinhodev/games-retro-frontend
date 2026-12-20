import style from "../../components/botao_comprar/botaocomprar.module.css"
export default function Botaocomprar(){
    return(
        <div className={style.containerbotaocomprar}>
            <button className={style.containerbotaocomprarb1}>
                COMPRAR +
            </button>
        </div>
    )
}