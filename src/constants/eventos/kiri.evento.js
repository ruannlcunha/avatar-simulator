import KIRI from "../../assets/img/characters/kiri.png"
import PANDORA from "../../assets/img/backgrounds/pandora_2.jpeg"

export const KIRI_EVENTO = {
    id: 6,
    titulo: "Kiri",
    img: KIRI,
    cenas: [
        {
            id: 1,
            personagem: null,
            fundo: PANDORA,
            nome: null,
            texto: "*Você aprecia algumas flores fluorescentes no meio da floresta. Até que enxerga alguém próximo.",
        },
        {
            id: 2,
            personagem: KIRI,
            fundo: PANDORA,
            nome: "Kiri",
            texto: "Você consegue ouvir? O batimento cardíaco de Pandora...",
        },
        {
            id: 3,
            personagem: KIRI,
            fundo: PANDORA,
            nome: "Kiri",
            texto: "Eu me sinto diferente dos outros. Acho que você também se sente um pouco assim, não é?",
        },
        {
            id: 4,
            personagem: "AVATAR",
            fundo: PANDORA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `"Sim, eu te entendo."`,
                    proximaCena: {
                        idPai: 4,
                        personagem: KIRI,
                        fundo: PANDORA,
                        nome: "Kiri",
                        texto: "Fico feliz, assim me sinto um pouco menos sozinha.",
                    }
                },
                {
                    texto: `"Não, você é maluca."`,
                    proximaCena: {
                        idPai: 4,
                        personagem: KIRI,
                        fundo: PANDORA,
                        nome: "Kiri",
                        texto: "Você pensa o mesmo que os outros, mas tudo bem, não te julgo por isso.",
                    }
                },
            ],
        },
        {
            id: 5,
            personagem: KIRI,
            fundo: PANDORA,
            nome: "Kiri",
            texto: "Olhe para essas plantas fluorescentes, elas estão respirando junto com a gente.",
        },
        {
            id: 6,
            personagem: KIRI,
            fundo: PANDORA,
            nome: "Kiri",
            texto: "Eywa não está longe. Ela está em cada folha, em cada gota de água, em mim e em você.",
        },
        {
            id: 7,
            personagem: KIRI,
            fundo: PANDORA,
            nome: "Kiri",
            texto: "Não tenha medo do escuro da floresta. É aí que a verdadeira beleza brilha.",
        },
        {
            id: 8,
            personagem: KIRI,
            fundo: PANDORA,
            nome: "Kiri",
            texto: "Eu tenho que ir visitar minha mãe no laboratório. Te vejo por ai.",
            isCompleted: true,
            navigateTo: "/home",
        },
    ]
}