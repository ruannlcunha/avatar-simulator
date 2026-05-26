import TSIREYA from "../../assets/img/characters/tsireya.png"
import TSIREYA_2 from "../../assets/img/characters/tsireya_2.png"
import PRAIA from "../../assets/img/backgrounds/praia.jpeg"
import OCEANO from "../../assets/img/backgrounds/oceano.png"

export const TSIREYA_EVENTO = {
    id: 4,
    titulo: "Tsireya",
    img: TSIREYA,
    cenas: [
        {
            id: 1,
            personagem: null,
            fundo: PRAIA,
            nome: null,
            texto: "*Você explora os mares de Pandora com um pequeno barco. Até que encontra um pequeno povo Na'vi.",
        },
        {
            id: 2,
            personagem: TSIREYA,
            fundo: PRAIA,
            nome: "Tsireya",
            texto: "Seja bem-vinda ao recife.",
        },
        {
            id: 3,
            personagem: TSIREYA,
            fundo: PRAIA,
            nome: "Tsireya",
            texto: "Seus braços são finos para nadar, mas eu posso te ensinar como as coisas funcionam por aqui. Claro, se você quiser.",
        },
        {
            id: 4,
            personagem: "AVATAR",
            fundo: PRAIA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `"Claro, aceita sua orientação."`
                },
                {
                    texto: `"Não obrigada, prefiro não nadar em águas perigosas."`,
                    proximaCena: {
                        idPai: 4,
                        personagem: TSIREYA,
                        fundo: PRAIA,
                        nome: "Tsireya",
                        texto: "Essas águas são perigosas apenas para aqueles que não a conhecem. Me dê uma chance para lhe mostrar a beleza do caminho da água.",
                        proximaCena: {
                            idPai: 4,
                            personagem: "AVATAR",
                            fundo: PRAIA,
                            nome: "Escolha:",
                            escolhas: [
                                {
                                    texto: `"Ok, vou dar uma chance."`
                                },
                                {
                                    texto: `"Desculpe, mas meu caminho é outro."`,
                                    proximaCena: {
                                        idPai: 4,
                                        personagem: null,
                                        fundo: PRAIA,
                                        nome: null,
                                        texto: "*Você vai embora em seu barco.",
                                        navigateTo: "/home",
                                    }
                                },
                            ],
                        }
                    }
                },
            ],
        },
        {
            id: 5,
            personagem: TSIREYA,
            fundo: PRAIA,
            nome: "Tsireya",
            texto: "O caminho da água não tem começo nem fim. O mar está ao seu redor e dentro de você. O mar dá e o mar leva.",
        },
        {
            id: 6,
            personagem: TSIREYA,
            fundo: PRAIA,
            nome: "Tsireya",
            texto: "A água conecta todas as coisas, a vida à morte, a escuridão à luz.",
        },
        {
            id: 7,
            personagem: TSIREYA,
            fundo: PRAIA,
            nome: "Tsireya",
            texto: "Deixe o oceano respirar através de você.",
        },
        {
            id: 8,
            personagem: TSIREYA,
            fundo: PRAIA,
            nome: "Tsireya",
            texto: "Aqui, suba em cima deste Ilu. Mas vá com calma, vocês precisam se conectar como um só ser.",
        },
        {
            id: 9,
            personagem: "AVATAR",
            fundo: PRAIA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `Subir no Ilu.`,
                },
                {
                    texto: `"Não subir no Ilu."`,
                    proximaCena: {
                        idPai: 9,
                        personagem: TSIREYA,
                        fundo: PRAIA,
                        nome: "Tsireya",
                        texto: "Calma, não fique com medo, todos nós já tivemos nossa primeira experiência com eles, é normal.",
                        proximaCena: {
                            idPai: 9,
                            personagem: TSIREYA,
                            fundo: PRAIA,
                            nome: "Tsireya",
                            texto: "Apenas vá devagar, e você e ele vão se entender.",
                        },
                    },
                }
            ],
        },
        {
            id: 10,
            personagem: null,
            fundo: PRAIA,
            nome: null,
            texto: "*Você consegue subir no Ilu.",
        },
        {
            id: 11,
            personagem: TSIREYA,
            fundo: PRAIA,
            nome: "Tsireya",
            texto: "Parabéns! Você conseguiu!",
        },
        {
            id: 12,
            personagem: TSIREYA,
            fundo: PRAIA,
            nome: "Tsireya",
            texto: "Agora venha, vamos nadar um pouco juntas.",
        },
        {
            id: 13,
            personagem: null,
            fundo: OCEANO,
            nome: null,
            texto: "Vocês mergulham juntas e nadam pelo oceano do recife.",
        },
        {
            id: 14,
            personagem: TSIREYA_2,
            fundo: OCEANO,
            nome: "Tsireya",
            texto: "*Faz movimentos com a mão, perguntando se você está gostando.",
        },
        {
            id: 15,
            personagem: "AVATAR",
            fundo: OCEANO,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `Responder com língua de sinais que está gostando.`,
                    proximaCena: {
                        idPai: 15,
                        personagem: TSIREYA_2,
                        fundo: OCEANO,
                        nome: "Tsireya",
                        texto: "*Dá um sorriso orgulhosa.",
                    },
                },
                {
                    texto: `Fazer qualquer sinal com as mãos.`,
                    proximaCena: {
                        idPai: 15,
                        personagem: TSIREYA_2,
                        fundo: OCEANO,
                        nome: "Tsireya",
                        texto: "*Dá uma risada e parece ter achado fofo.",
                    },
                },
                {
                    texto: `Não responder nada.`,
                }
            ],
        },
        {
            id: 16,
            personagem: null,
            fundo: PRAIA,
            nome: null,
            texto: "*Vocês voltam para a beira da praia. O sol já está se pondo.",
        },
        {
            id: 17,
            personagem: TSIREYA,
            fundo: PRAIA,
            nome: "Tsireya",
            texto: "Eu amei esse tempo juntas, quem sabe podemos fazer isso mais vezes.",
        },
        {
            id: 18,
            personagem: TSIREYA,
            fundo: PRAIA,
            nome: "Tsireya",
            texto: "Até outro dia, amiga!",
            isCompleted: true,
            navigateTo: "/home",
        },
    ]
}