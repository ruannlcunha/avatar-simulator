import SPIDER from "../../assets/img/characters/spider.png"
import PANDORA from "../../assets/img/backgrounds/pandora_2.jpeg"

export const SPIDER_EVENTO = {
    id: 5,
    titulo: "Spider",
    img: SPIDER,
    cenas: [
        {
            id: 1,
            personagem: null,
            fundo: PANDORA,
            nome: null,
            texto: "*Você ouve som de animais perigosos por perto, então fica atenta para ataques.",
        },
        {
            id: 2,
            personagem: null,
            fundo: PANDORA,
            nome: null,
            texto: "*Você enxerga movimentação atrás de algumas árvores, então aponta sua arma na direção.",
        },
        {
            id: 3,
            personagem: SPIDER,
            fundo: PANDORA,
            nome: "Spider",
            texto: `*Em língua Na'vi: "Para! Não atira, eu sou do povo do céu mas estou do seu lado!"`,
        },
        {
            id: 4,
            personagem: SPIDER,
            fundo: PANDORA,
            nome: "Spider",
            texto: `Espera, você é um avatar. Assim como o Jake e o Norm.`,
        },
        {
            id: 5,
            personagem: SPIDER,
            fundo: PANDORA,
            nome: "Spider",
            texto: "Crescer com os Na'vi não é fácil quando você precisa de uma máscara para respirar, mas este é o meu lar.",
        },
        {
            id: 6,
            personagem: SPIDER,
            fundo: PANDORA,
            nome: "Spider",
            texto: "Eu conheço os costumes do povo daqui. Posso te ajudar.",
        },
        {
            id: 7,
            personagem: SPIDER,
            fundo: PANDORA,
            nome: "Spider",
            texto: "Gostaria de aprender um pouco sobre a língua dos Na'vi?",
        },
        {
            id: 8,
            personagem: "AVATAR",
            fundo: PANDORA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `Aprender com Spider.`,
                    proximaCena: {
                        idPai: 8,
                        personagem: null,
                        fundo: PANDORA,
                        nome: null,
                        texto: "*Você aprende a linguagem Na'vi.",
                        proximaCena: {
                            idPai: 8,
                            personagem: SPIDER,
                            fundo: PANDORA,
                            nome: "Spider",
                            texto: "Isso! Você tá falando muito bem agora, mas continue praticando e você vai ficar fluente que nem eu.",
                        }
                    }
                },
                {
                    texto: `Recusar oferta.`,
                    proximaCena: {
                        idPai: 8,
                        personagem: SPIDER,
                        fundo: PANDORA,
                        nome: "Spider",
                        texto: "Bom, você que sabe, parceira.",
                    },
                },
            ],
        },
        {
            id: 9,
            personagem: SPIDER,
            fundo: PANDORA,
            nome: "Spider",
            texto: "Não importa o que digam sobre o meu sangue... minha família são os Sully.",
        },
        {
            id: 10,
            personagem: SPIDER,
            fundo: PANDORA,
            nome: "Spider",
            texto: "Vá pelas árvores, é mais rápido. Te vejo por ai!",
            isCompleted: true,
            navigateTo: "/home",
        },
    ]
}