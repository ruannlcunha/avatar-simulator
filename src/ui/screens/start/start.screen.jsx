import "./start.style.css"
import { ContainerScreen } from "../../components/";
import { useNavigate } from "react-router-dom";
import useGlobalUser from "../../../context/global-user.context";

export function StartScreen() {
    const navigate = useNavigate();
    const [user] = useGlobalUser()

    return (
        <ContainerScreen>
            <div className="start-screen">
                <h1><span style={{color: "var(--pacific-blue)"}}>Pandora</span> Simulator</h1>
                <h2>Edição Especial: <span style={{color: "var(--pink)"}}>Helen</span></h2>

                <div className="botoes-list">
                    <button onClick={()=>navigate("/novo-jogo")} className="botao">Novo</button>
                    <button disabled={!user.avatar} className={!user.avatar ? "desativado" : null} onClick={user.avatar ? ()=>navigate("/home") : null}>
                        Continuar
                    </button>
                </div>
            </div>
        </ContainerScreen>
    )

}