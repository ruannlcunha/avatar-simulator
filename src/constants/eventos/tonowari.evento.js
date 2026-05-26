import TONOWARI from "../../assets/img/characters/tonowari.png"
import SKIMWING from "../../assets/img/characters/skimwing.png"
import PRAIA from "../../assets/img/backgrounds/praia.jpeg"
import OCEANO from "../../assets/img/backgrounds/oceano.png"

export const TONOWARI_EVENTO = {
    id: 10,
    titulo: "Tonowari",
    img: TONOWARI,
    cenas: [
        {
            id: 1,
            personagem: TONOWARI,
            fundo: PRAIA,
            nome: "Tonowari",
            texto: "Eu sou Tonowari. Você pede refúgio para o seu povo ou traz a guerra para as minhas praias?",
        },
        {
            id: 2,
            personagem: TONOWARI,
            fundo: PRAIA,
            nome: "Tonowari",
            texto: "Nossas leis são claras. Se você viver entre nós, viverá como o povo do recife.",
        },
        {
            id: 3,
            personagem: TONOWARI,
            fundo: PRAIA,
            nome: "Tonowari",
            texto: "Você possui habilidades o suficiente para domar uma montaria de guerreiro?",
        },
        {
            id: 4,
            personagem: "AVATAR",
            fundo: PRAIA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `"Sim, eu vou te mostrar que sou capaz." *Domar um Skimwing.`
                },
                {
                    texto: `"Não, ainda não estou pronta para isso."`,
                    proximaCena: {
                        idPai: 4,
                        personagem: TONOWARI,
                        fundo: PRAIA,
                        nome: "Tonowari",
                        texto: "Certo, você é bem vinda aqui, então aprenda com nosso povo e busque melhorar suas habilidades.",
                        navigateTo: "/home",
                    }
                },
            ],
        },
        {
            id: 5,
            personagem: null,
            fundo: OCEANO,
            nome: "Tutorial",
            texto: "Aperte o botão vermelho para aumentar o progresso. Complete a barra de progresso até o final do temporizador para ter sucesso.",
        },
        {
            id: 6,
            personagem: SKIMWING,
            fundo: OCEANO,
            nome: null,
            texto: null,
            tempo: 20,
            objetivo: 100,
            resultado: {
                cenaSucesso: {
                    idPai: 6,
                    personagem: TONOWARI,
                    fundo: PRAIA,
                    nome: "Tonowari",
                    texto: "Parabéns! Você conseguiu domar com perfeição uma montaria de guerreiro.",
                    proximaCena: {
                        idPai: 6,
                        personagem: TONOWARI,
                        fundo: PRAIA,
                        nome: "Tonowari",
                        texto: "Eu te declaro como uma legítima Metkayina! Seu lar é o Recife!",
                        isCompleted: true,
                        navigateTo: "/home",
                    },
                },
                cenaFalha: {
                    idPai: 6,
                    personagem: TONOWARI,
                    fundo: PRAIA,
                    nome: "Tonowari",
                    texto: "Está tudo bem, você foi corajosa em tentar.",
                    proximaCena: {
                        idPai: 6,
                        personagem: TONOWARI,
                        fundo: PRAIA,
                        nome: "Tonowari",
                        texto: "Você é bem vinda aqui, então aprenda com nosso povo e busque melhorar suas habilidades.",
                        navigateTo: "/home",
                    },
                },
            }
        },
    ]
}