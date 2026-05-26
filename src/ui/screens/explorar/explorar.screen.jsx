import { useEffect, useState } from "react"
import { Cena, ContainerScreen } from "../../components"
import "./explorar.style.css"
import { EVENTOS } from "../../../constants/eventos.constant";
import { getRandomInt } from "../../../utils/random-number.util";
import { useNavigate, useSearchParams } from "react-router-dom";
import useGlobalUser from "../../../context/global-user.context";

export function ExplorarScreen() {
    const [evento, setEvento] = useState(null);
    const [searchParams] = useSearchParams();
    const [user] = useGlobalUser()
    const navigate = useNavigate()

    useEffect(()=>{
        fetchEvento()
    },[])

    function fetchEvento() {
        let novoEvento = null
        const eventoParams = searchParams.get("evento");
        if(eventoParams) {
            if(user.progresso.some(progresso=> progresso == Number(eventoParams))) {
                novoEvento = EVENTOS.find(evento=> evento.id === Number(eventoParams))
            }
            else {
                navigate("/")
            }
        }
        else {
            const bloqueados = EVENTOS.filter(evento=> !user.progresso.some(progresso=> progresso === evento.id))
            const randomNumber = getRandomInt(0, bloqueados.length-1)
            novoEvento = bloqueados[randomNumber]
        }
        setEvento(novoEvento)
    }

    return (
        <ContainerScreen>
            <div className="explorar-screen">
                {evento ? <Cena evento={evento} cenas={evento.cenas}/> : null}
            </div>
        </ContainerScreen>
    )

}