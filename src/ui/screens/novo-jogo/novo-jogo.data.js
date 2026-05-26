import LAB_FUNDO from "../../../assets/img/backgrounds/laboratorios.png"
import CAMARA from "../../../assets/img/backgrounds/camara.png"
import ESPELHO from "../../../assets/img/backgrounds/espelho.png"
import PANDORA from "../../../assets/img/backgrounds/pandora_2.jpeg"
import NORM from "../../../assets/img/characters/norm.png"
import HELEN from "../../../assets/img/characters/helen.png"

export const NOVO_JOGO = [
    {
        id: 1,
        personagem: NORM,
        fundo: LAB_FUNDO,
        nome: "Norm",
        texto: "Olá agente Manjourani, você está pronta pra começar seu processo de transferência?",
    },
    {
        id: 2,
        personagem: null,
        fundo: LAB_FUNDO,
        nome: "Escolha:",
        escolhas: [
            {
                texto: `"Sim, estou pronta."`,
                proximaCena: {
                    idPai: 2,
                    personagem: NORM,
                    fundo: LAB_FUNDO,
                    nome: "Norm",
                    texto: "Perfeito! Vamos começar então.",
                }
            },
            {
                texto: `"EEEEUUUU???? Eu não to pronta não vey."`,
                proximaCena: {
                        idPai: 2,
                        personagem: NORM,
                        fundo: LAB_FUNDO,
                        nome: "Norm",
                        texto: "Haha! Você é tão engraçada quanto dizem. Vamos começar.",
                    },
            },
        ],
    },
    {
        id: 3,
        personagem: null,
        fundo: CAMARA,
        nome: null,
        texto: "*Você adentra a câmara tecnológica.",
    },
    {
        id: 4,
        personagem: null,
        fundo: CAMARA,
        nome: null,
        texto: "*Um tempo se passa e você finalmente acorda.",
    },
    {
        id: 5,
        personagem: NORM,
        fundo: LAB_FUNDO,
        nome: "Norm",
        texto: "Bem vinda de volta, agente Manjourani, você agora está no corpo de um Na'vi através do programa Avatar.",
    },
    {
        id: 6,
        personagem: NORM,
        fundo: LAB_FUNDO,
        nome: "Norm",
        texto: "Se veja no espelho!",
    },
    {
        id: 7,
        personagem: null,
        fundo: ESPELHO,
        nome: null,
        texto: "*Você pega um espelho na mesa ao lado e se enxerga por ele.",
    },
    {
        id: 8,
        personagem: HELEN,
        fundo: LAB_FUNDO,
        nome: "Escolha:",
        escolhas: [
            {
                texto: `"É mais impressionante do que eu imaginei..."`
            },
            {
                texto: `"MANO! Eu to azul?!?!"`
            },
        ],
    },
    {
        id: 9,
        personagem: NORM,
        fundo: LAB_FUNDO,
        nome: "Norm",
        texto: "Bom, agora que deu certo, o seu objetivo é explorar as terras de Pandora e registrar suas descobertas no seu Diário.",
    },
    {
        id: 10,
        personagem: NORM,
        fundo: LAB_FUNDO,
        nome: "Norm",
        texto: "Registre tudo que você encontrar por ai, mas cuidado, essa terra é perigosa...",
    },
    {
        id: 11,
        personagem: NORM,
        fundo: LAB_FUNDO,
        nome: "Norm",
        texto: "Boa sorte agente, ou melhor, Avatar Le'li.",
    },
    {
        id: 12,
        personagem: null,
        fundo: LAB_FUNDO,
        nome: null,
        texto: "*Você se apronta e sai do laboratório.",
    },
    {
        id: 13,
        personagem: null,
        fundo: PANDORA,
        nome: null,
        texto: "Bem vinda a Pandora.",
        navigateTo: "/home",
        onNext: (functions)=>{
            functions.setUser({...functions.user, avatar: 1, progresso: []})
        },
    },
]