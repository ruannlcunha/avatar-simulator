import QUARITCH from "../../assets/img/characters/quaritch.png"
import PANDORA from "../../assets/img/backgrounds/pandora_2.jpeg"

export const CONFLITO_EVENTO = {
    id: 100,
    titulo: "Coronel Quaritch",
    img: QUARITCH,
    cenas: [
        {
            id: 1,
            personagem: null,
            fundo: PANDORA,
            nome: "Tutorial",
            texto: "Aperte o botão vermelho para aumentar o progresso. Complete a barra de progresso até o final do temporizador para ter sucesso.",
        },
        {
            id: 2,
            personagem: QUARITCH,
            fundo: PANDORA,
            nome: null,
            texto: null,
            tempo: 3,
            objetivo: 10,
            resultado: {
                cenaSucesso: {
                    idPai: 2,
                    personagem: QUARITCH,
                    fundo: PANDORA,
                    nome: "Coronel Quaritch",
                    texto: "Parabens",
                    isCompleted: true,
                    navigateTo: "/home",
                },
                cenaFalha: {
                    idPai: 2,
                    personagem: QUARITCH,
                    fundo: PANDORA,
                    nome: "Coronel Quaritch",
                    texto: "Você falhou.",
                    navigateTo: "/home",
                },
            }
        },
        {
            id: 8,
            personagem: QUARITCH,
            fundo: PANDORA,
            nome: "Coronel Quaritch",
            texto: "Enfim... Tome cuidado lá fora, tá bom? Promete?",
            isCompleted: true,
            navigateTo: "/home",
        },
    ]
}