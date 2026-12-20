import style from '../../components/cards_jogos/cards_jogos.module.css'
import   Botaocomprar from "../botao_comprar/botaocomprar"
import Botaoalugar from '../botao_alugar/botaoalugar'

interface Jogo {
  titulo: string;
  console: string;
  ano: number;
  precoComprar: number;
  precoAluguelDia: number;
  imagem:string

}
export default function CardJogos({ obj }: { obj: Jogo } ) {
    
  
    return(


    <div className={style.container}>
        <div className={style.containerdiv1}>
         <img src={obj.imagem} alt="" className={style.containerdiv1img} />
        </div>
        <div className={style.containerdiv2}>
       <span className={style.containerdiv2span}>{obj.console} · {obj.ano}</span>
       <h3 className={style.containerdiv2h3}>{obj.titulo}</h3>
       <p className={style.containerdiv2p}>Muito bom · Testado</p>
       <div className={style.containerdiv2botoes}>
       <div className={style.containerdiv2botaocomprar}>
        <div className={style.containerdiv2botaocompraretiqueta}>Comprar</div>
        <span className={style.containerdiv2botaocomprarspanpreco}>R$ {obj.precoComprar}</span>
        <Botaocomprar/>

       </div >
       <div className={style.containerdiv2botaoalugar}>
        <div className={style.containerdiv2botaoalugaretiqueta}>Alugar</div>
        <span className={style.containerdiv2botaoalugarspanpreco}>R$ {obj.precoAluguelDia}/dia</span>
        <Botaoalugar/>
        </div> 
       </div>
       
    </div>   
    </div>

    )
}