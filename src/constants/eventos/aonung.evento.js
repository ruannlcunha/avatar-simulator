import AONUNG from "../../assets/img/characters/aonung.png"
import AONUNG_2 from "../../assets/img/characters/aonung_2.png"
import PRAIA from "../../assets/img/backgrounds/praia.jpeg"
import OCEANO from "../../assets/img/backgrounds/oceano.png"

export const AONUNG_EVENTO = {
    id: 9,
    titulo: "Aonung",
    img: AONUNG,
    cenas: [
        {
            id: 1,
            personagem: AONUNG,
            fundo: PRAIA,
            nome: "Aonung",
            texto: "O que um mutante da floresta está fazendo nas nossas praias?",
        },
        {
            id: 2,
            personagem: AONUNG,
            fundo: PRAIA,
            nome: "Aonung",
            texto: "Você não sabe nem nadar direito. Vai acabar virando comida de Akula.",
        },
        {
            id: 3,
            personagem: AONUNG,
            fundo: PRAIA,
            nome: "Aonung",
            texto: "Se for entrar na água, tente não passar vergonha na frente da minha irmã.",
        },
        {
            id: 4,
            personagem: "AVATAR",
            fundo: PRAIA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `"Eu posso vencer de você em uma corrida." *Desafiar ele.`
                },
                {
                    texto: `"Foi mal, não vou nadar mais nessas praias."`,
                    proximaCena: {
                        idPai: 4,
                        personagem: AONUNG,
                        fundo: PRAIA,
                        nome: "Aonung",
                        texto: "Certo, suma daqui aberração!",
                        navigateTo: "/home",
                    }
                },
            ],
        },
        {
            id: 5,
            personagem: AONUNG,
            fundo: PRAIA,
            nome: "Aonung",
            texto: "Corajosa... Suba em seu Ilu. Vamos ver se você consegue me acompanhar.",
        },
        {
            id: 6,
            personagem: null,
            fundo: PRAIA,
            nome: null,
            texto: "*Vocês sobem em seus Ilus e mergulham no mar.",
        },
        {
            id: 7,
            personagem: null,
            fundo: OCEANO,
            nome: "Tutorial",
            texto: "Aperte o botão vermelho para aumentar o progresso. Complete a barra de progresso até o final do temporizador para ter sucesso.",
        },
        {
            id: 8,
            personagem: AONUNG_2,
            fundo: OCEANO,
            nome: null,
            texto: null,
            tempo: 25,
            objetivo: 100,
            resultado: {
                cenaSucesso: {
                    idPai: 8,
                    personagem: AONUNG,
                    fundo: PRAIA,
                    nome: "Aonung",
                    texto: "Uou! Você é melhor do que eu imaginava. Talvez eu tenha mesmo te subestimado.",
                    proximaCena: {
                        idPai: 8,
                        personagem: AONUNG,
                        fundo: PRAIA,
                        nome: "Aonung",
                        texto: "Gostei de você. Apareça mais vezes e vamos ver quem se sai melhor na próxima.",
                        isCompleted: true,
                        navigateTo: "/home",
                    },
                },
                cenaFalha: {
                    idPai: 8,
                    personagem: AONUNG,
                    fundo: PRAIA,
                    nome: "Aonung",
                    texto: "Haha! Eu sabia! Mutantes igual você com esses bracinhos finos não conseguem aguentar a pressão do caminho da água.",
                    proximaCena: {
                        idPai: 8,
                        personagem: AONUNG,
                        fundo: PRAIA,
                        nome: "Aonung",
                        texto: "Tenta de novo em outra vida, mané!",
                        navigateTo: "/home",
                    },
                },
            }
        },
    ]
}