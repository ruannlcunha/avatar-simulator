import TUK from "../../assets/img/characters/tuk.png"
import PANDORA from "../../assets/img/backgrounds/pandora_2.jpeg"

export const TUK_EVENTO = {
    id: 3,
    titulo: "Tuk",
    img: TUK,
    cenas: [
        {
            id: 1,
            personagem: null,
            fundo: PANDORA,
            nome: null,
            texto: "*Você caminha atenta pela floresta, até que algo cutuca a sua perna.",
        },
        {
            id: 2,
            personagem: TUK,
            fundo: PANDORA,
            nome: "Tuk",
            texto: "Oi! Você quer brincar?",
        },
        {
            id: 3,
            personagem: TUK,
            fundo: PANDORA,
            nome: "Tuk",
            texto: "Nossa, você é bem alta! É uma guerreira de verdade?",
        },
        {
            id: 4,
            personagem: "AVATAR",
            fundo: PANDORA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `"Sim, sou uma grande guerreira."`
                },
                {
                    texto: `"Não, sou uma exploradora."`
                },
            ],
        },
        {
            id: 5,
            personagem: TUK,
            fundo: PANDORA,
            nome: "Tuk",
            texto: "Uou! Que legal!!",
        },
        {
            id: 6,
            personagem: TUK,
            fundo: PANDORA,
            nome: "Tuk",
            texto: "Meus irmãos disseram para eu ficar aqui, mas eu quero ir na missão com você!",
        },
        {
            id: 7,
            personagem: "AVATAR",
            fundo: PANDORA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `"Claro, vamos em uma missão!" (Brincar com ela)`,
                    proximaCena: {
                        idPai: 7,
                        personagem: null,
                        fundo: PANDORA,
                        nome: null,
                        texto: "*Você brinca com ela.",
                        proximaCena: {
                            idPai: 7,
                            personagem: TUK,
                            fundo: PANDORA,
                            nome: "Tuk",
                            texto: "Isso foi muito divertido! Precisamos fazer isso de novo mais vezes!",
                        }
                    }
                },
                {
                    texto: `"Não, é perigoso demais."`,
                    proximaCena: {
                        idPai: 7,
                        personagem: TUK,
                        fundo: PANDORA,
                        nome: "Tuk",
                        texto: "Você é muito chata... Me lembra meus irmãos que não me deixam brincar por ai.",
                    },
                },
            ],
        },
        {
            id: 8,
            personagem: TUK,
            fundo: PANDORA,
            nome: "Tuk",
            texto: "Enfim... Tome cuidado lá fora, tá bom? Promete?",
            isCompleted: true,
            navigateTo: "/home",
        },
    ]
}