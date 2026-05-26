import NEYTIRI from "../../assets/img/characters/neytiri.png"
import PANDORA from "../../assets/img/backgrounds/pandora_3.png"

export const NEYTIRI_EVENTO = {
    id: 2,
    titulo: "Neytiri",
    img: NEYTIRI,
    cenas: [
        {
            id: 1,
            personagem: null,
            fundo: PANDORA,
            nome: null,
            texto: "*Você caminha pela floresta em busca de frutas para se alimentar.",
        },
        {
            id: 2,
            personagem: NEYTIRI,
            fundo: PANDORA,
            nome: "Neytiri",
            texto: "Fique onde está. Eywa está de olho em você.",
        },
        {
            id: 3,
            personagem: NEYTIRI,
            fundo: PANDORA,
            nome: "Neytiri",
            texto: "O povo do céu costuma trazer apenas destruição. Mostre-me que você é diferente.",
        },
        {
            id: 4,
            personagem: NEYTIRI,
            fundo: PANDORA,
            nome: "Neytiri",
            texto: "Para caminhar entre nós, você deve aprender a ver. Não com os olhos, mas com o coração.",
        },
        {
            id: 5,
            personagem: NEYTIRI,
            fundo: PANDORA,
            nome: "Neytiri",
            texto: "Pandora não é um lugar para ser conquistado, é uma mãe para ser respeitada.",
        },
        {
            id: 6,
            personagem: NEYTIRI,
            fundo: PANDORA,
            nome: "Neytiri",
            texto: "Que o seu arco seja firme e que os espíritos dos antepassados guiem seus passos.",
        },
        {
            id: 7,
            personagem: null,
            fundo: PANDORA,
            nome: null,
            texto: "*A mulher então some rapidamente entre as árvores. Ela parece uma caçadora habilidosa.",
            isCompleted: true,
            navigateTo: "/home",
        },
    ]
}