import "./home.style.css"
import { ContainerScreen } from "../../components";
import { useNavigate } from "react-router-dom";
import useGlobalUser from "../../../context/global-user.context";
import { AVATAR } from "../../../constants/avatar.constant";
import { calcularPorcentagem } from "../../../utils/calcular-porcentagem.util";
import { EVENTOS } from "../../../constants/eventos.constant";

export function HomeScreen() {
    const navigate = useNavigate();
    const [user] = useGlobalUser()

    function getExplorarBloqueado() {
        const desbloqueados = EVENTOS.filter(evento => user.progresso.some(progresso => progresso === evento.id))
        if(calcularPorcentagem(desbloqueados.length, EVENTOS.length) == 100) {
            return true
        }
        return false
    }

    return (
        <ContainerScreen>
            <div className="home-screen">
                <div className="botoes-list">
                    <h1>Menu</h1>
                    <button onClick={!getExplorarBloqueado() ? () => navigate("/explorar") : null} className={getExplorarBloqueado() ? "bloqueado" : null}>Explorar</button>
                    <button onClick={() => navigate("/diario")}>Diário</button>
                    <button onClick={() => navigate("/avatar")}>Avatar</button>
                    <button onClick={() => navigate("/")}>Sair</button>
                </div>
                {user.avatar ? <img className="avatar" src={AVATAR[user.avatar].img} alt="Avatar da Helen." /> : null}
            </div>
        </ContainerScreen>
    )

}