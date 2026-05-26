import JAKE from "../../assets/img/characters/jake.png"
import PANDORA from "../../assets/img/backgrounds/pandora_3.png"

export const JAKE_EVENTO = {
    id: 1,
    titulo: "Jake Sully",
    img: JAKE,
    cenas: [
        {
            id: 1,
            personagem: null,
            fundo: PANDORA,
            nome: null,
            texto: "*Você caminha pela mata de Pandora, até que escuta um barulho entre as árvores.",
        },
        {
            id: 2,
            personagem: JAKE,
            fundo: PANDORA,
            nome: "Jake Sully",
            texto: "Ei, você ai!",
        },
        {
            id: 3,
            personagem: JAKE,
            fundo: PANDORA,
            nome: "Jake Sully",
            texto: "Você é que nem eu. Um Avatar",
        },
        {
            id: 4,
            personagem: JAKE,
            fundo: PANDORA,
            nome: "Jake Sully",
            texto: "Eu também fui humano uma vez, mas decidi me tornar um Na'vi. Foi a melhor decisão que já tomei.",
        },
        {
            id: 5,
            personagem: JAKE,
            fundo: PANDORA,
            nome: "Jake Sully",
            texto: "Espero que você não seja igual aos outros agentes militares.",
        },
        {
            id: 6,
            personagem: JAKE,
            fundo: PANDORA,
            nome: "Jake Sully",
            texto: "Explore Pandora e veja com seus próprios olhos a beleza desse lugar.",
        },
        {
            id: 7,
            personagem: JAKE,
            fundo: PANDORA,
            nome: "Jake Sully",
            texto: "Tenho certeza que irá se apaixonar por essas terras, assim como eu.",
        },
        {
            id: 8,
            personagem: JAKE,
            fundo: PANDORA,
            nome: "Jake Sully",
            texto: "Boa sorte, se precisar de ajuda procure por Toruk Makto. Adeus.",
            isCompleted: true,
            navigateTo: "/home",
        },
    ]
}