import "./cena.style.css"
import norm from "../../../assets/img/characters/norm.png"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import useGlobalUser from "../../../context/global-user.context"
import { AVATAR } from "../../../constants/avatar.constant"
import { calcularPorcentagem } from "../../../utils/calcular-porcentagem.util"

export function Cena({ evento, cenas }) {
    const navigate = useNavigate()
    const [cenaAtual, setCenaAtual] = useState(null)
    const [progressoAtual, setProgressoAtual] = useState(0)
    const [tempoTotal, setTempoTotal] = useState(0)
    const [tempoAtual, setTempoAtual] = useState(0)
    const [tempoId, setTempoId] = useState(null)
    const [user, setUser] = useGlobalUser()
    const functions = { user, setUser }

    useEffect(() => {
        setCenaAtual(cenas[0])
    }, [cenas])

    useEffect(() => {
        if (cenaAtual) {
            if (cenaAtual.tempo) {
                setTempoAtual(cenaAtual.tempo)
                setTempoTotal(cenaAtual.tempo)
            }
            if (!cenaAtual.tempo) {
                setTempoAtual(0)
                setTempoTotal(0)
                clearInterval(tempoId)
                setTempoId(null)
            }
        }
    }, [cenaAtual])

    useEffect(() => {
        if (tempoTotal) {
            const _tempoId = setInterval(() => {
                setTempoAtual((tempo) => {
                    return tempo - 1
                });
            }, [1000])
            setTempoId(_tempoId)
        }
    }, [tempoTotal])

    useEffect(() => {
        if (!tempoAtual && tempoTotal) {
            setCenaAtual(cenaAtual.resultado.cenaFalha)
        }
    }, [tempoAtual])

    function getPorcentagem() {
        return Math.trunc(calcularPorcentagem(progressoAtual, cenaAtual.objetivo))
    }

    function handleApertarConflito() {
        if (progressoAtual + 1 >= cenaAtual.objetivo) {
            setCenaAtual(cenaAtual.resultado.cenaSucesso)
            return
        }
        setProgressoAtual(progressoAtual + 1)
    }

    function handleProximo() {
        let proximaCena = null
        if (cenaAtual.proximaCena) {
            proximaCena = cenaAtual.proximaCena
        }
        else if (cenaAtual.idPai) {
            proximaCena = cenas.find(cena => cena.id === cenaAtual.idPai + 1)
        }
        else if (cenaAtual.id) {
            proximaCena = cenas.find(cena => cena.id === cenaAtual.id + 1)
        }

        if (cenaAtual.onNext) cenaAtual.onNext(functions)
        if (cenaAtual.isCompleted) setUser({ ...user, progresso: [...user.progresso, evento.id] })
        if (cenaAtual.navigateTo) navigate(cenaAtual.navigateTo)
        if (proximaCena) setCenaAtual(proximaCena)
    }

    function handleEscolher(escolha) {
        let proximaCena = null
        if (escolha.proximaCena) {
            proximaCena = escolha.proximaCena
        }
        else {
            proximaCena = cenas.find(cena => cena.id === cenaAtual.id + 1)
        }
        setCenaAtual(proximaCena)
    }

    function renderTexto() {
        return (
            <>
                <p>{cenaAtual.texto}</p>
                <div className="ticker">
                    <h3>{"<Clique para continuar>"}</h3>
                </div>
            </>
        )
    }

    function renderEscolhas() {
        return (
            <ul>
                {
                    cenaAtual.escolhas.map(escolha => {
                        return (
                            <li>
                                <button className="botao" onClick={() => handleEscolher(escolha)}>{escolha.texto}</button>
                            </li>
                        )
                    })
                }
            </ul>
        )
    }

    function renderVoltarButton() {
        return (
            <button className="voltar-button esquerda" onClick={() => navigate(evento ? "/home" : "/")}>{"[Voltar]"}</button>
        )
    }
    function renderPularButton() {
        return (
            <button className="voltar-button direita" onClick={()=>setCenaAtual(cenaAtual.resultado.cenaSucesso)}>{"[Pular]"}</button>
        )
    }

    return cenaAtual ? (
        <div className="cena-container" style={{ backgroundImage: `url(${cenaAtual.fundo})` }}>
            {renderVoltarButton()}
            {cenaAtual.objetivo ? renderPularButton() : null}
            {tempoAtual ? <h1 className="tempo">{tempoAtual}s</h1> : null}
            {cenaAtual.personagem ? <img src={cenaAtual.personagem === "AVATAR" ? AVATAR[user.avatar].img : cenaAtual.personagem} alt="Imagem do personagem." /> : null}
            {cenaAtual.nome || cenaAtual.texto || cenaAtual.escolhas ?
                <div className="dialogo-container">
                    <header>
                        {cenaAtual.nome ? <h1>{cenaAtual.nome}</h1> : null}
                    </header>
                    <section onClick={cenaAtual.texto ? handleProximo : null}>
                        {cenaAtual.texto ? renderTexto() : null}
                        {cenaAtual.escolhas ? renderEscolhas() : null}
                    </section>
                </div>
                : null}
            {cenaAtual.objetivo ?
                <div className="conflito-container">
                    <div className="porcentagem">
                        <h2><span style={{ color: "var(--mid-red)" }}>Progresso:</span> {getPorcentagem()}%</h2>
                        <div className="barra-porcentagem" style={{ background: `linear-gradient(to right, var(--red) ${`${getPorcentagem()}`}%, var(--light-grey) 1%)` }}></div>
                    </div>
                    <button onClick={handleApertarConflito}>
                        {`<Aperte>`}
                    </button>
                </div>
                : null}
        </div>
    ) : null

}