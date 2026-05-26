import { Cena, ContainerScreen } from "../../components"
import { NOVO_JOGO } from "./novo-jogo.data"
import "./novo-jogo.style.css"

export function NovoJogoScreen() {

    return (
        <ContainerScreen>
            <div className="novo-jogo-screen">
                <Cena cenas={NOVO_JOGO}/>
            </div>
        </ContainerScreen>
    )

}