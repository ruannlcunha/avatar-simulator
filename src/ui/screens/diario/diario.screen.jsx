import "./diario.style.css"
import { ContainerScreen } from "../../components";
import { useNavigate } from "react-router-dom";
import useGlobalUser from "../../../context/global-user.context";
import { useState } from "react";
import { EVENTOS } from "../../../constants/eventos.constant";
import { calcularPorcentagem } from "../../../utils/calcular-porcentagem.util";

export function DiarioScreen() {
    const navigate = useNavigate();
    const [user, setUser] = useGlobalUser()

    function getPorcentagem() {
        const desbloqueados = EVENTOS.filter(evento=> user.progresso.some(progresso=> progresso === evento.id))
        return Math.trunc(calcularPorcentagem(desbloqueados.length, EVENTOS.length))
    }

    function renderCardEvento(evento) {
        const isDesbloqueado= user.progresso.some(progresso=> progresso === evento.id)
        return (
            <li>
                <div className="esquerda">
                    <img src={evento.img} alt="" className={!isDesbloqueado ? "bloqueado" : null}/>
                </div>
                <div className="direita">
                    <h2>{isDesbloqueado ? evento.titulo : "???"}</h2>
                    {isDesbloqueado ?
                        <button onClick={()=>navigate(`/explorar?evento=${evento.id}`)}>Rever evento</button>
                    : <button disabled className="bloqueado">[Bloqueado]</button>}
                </div>
            </li>
        )
    }

    return (
        <ContainerScreen>
            <div className="diario-screen">
                <h1>Diário</h1>
                <div className="porcentagem">
                    <h2><span style={{ color: "var(--pink)" }}>Concluído:</span> {getPorcentagem()}%</h2>
                    <div className="barra-porcentagem" style={{ background: `linear-gradient(to right, var(--purple) ${`${getPorcentagem()}`}%, var(--light-grey) 1%)` }}></div>
                </div>
                {getPorcentagem() == 100 ? <p>Parabéns! Você explorou toda Pandora! Você agora é uma verdadeira Na'vi.</p> : null}
                <div className="eventos-list">
                    <ul>
                        {
                            EVENTOS.map(evento => {
                                return renderCardEvento(evento)
                            })
                        }
                    </ul>
                </div>
                <button onClick={() => navigate("/home")}>Voltar</button>
            </div>
        </ContainerScreen>
    )

}