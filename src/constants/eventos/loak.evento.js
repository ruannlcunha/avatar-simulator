import LOAK from "../../assets/img/characters/loak.png"
import LOAK_2 from "../../assets/img/characters/loak_2.png"
import TULKUN from "../../assets/img/characters/tulkun.png"
import PRAIA from "../../assets/img/backgrounds/praia.jpeg"
import OCEANO from "../../assets/img/backgrounds/oceano.png"

export const LOAK_EVENTO = {
    id: 7,
    titulo: "Lo'ak",
    img: LOAK,
    cenas: [
        {
            id: 1,
            personagem: null,
            fundo: PRAIA,
            nome: null,
            texto: "*Você está explorando o recife, até que alguém te chama.",
        },
        {
            id: 2,
            personagem: LOAK,
            fundo: PRAIA,
            nome: "Lo'ak",
            texto: "E aí! Relaxa, ninguém viu você chegar.",
        },
        {
            id: 3,
            personagem: LOAK,
            fundo: PRAIA,
            nome: "Lo'ak",
            texto: "Eles acham que eu não estou pronto, mas vou provar o meu valor. Você vem comigo?",
        },
        {
            id: 4,
            personagem: "AVATAR",
            fundo: PRAIA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `"Vamos!"`
                },
                {
                    texto: `"Não, isso não tem nada a ver comigo."`,
                    proximaCena: {
                        idPai: 4,
                        personagem: LOAK,
                        fundo: PRAIA,
                        nome: "Lo'ak",
                        texto: "Você tá certa, não vou te causar encrenca, assim como eu sempre faço. Vou indo nessa.",
                        navigateTo: "/home",
                    }
                },
            ],
        },
        {
            id: 5,
            personagem: LOAK,
            fundo: PRAIA,
            nome: "Lo'ak",
            texto: "Às vezes a gente precisa quebrar algumas regras para fazer o que é certo.",
        },
        {
            id: 6,
            personagem: LOAK,
            fundo: PRAIA,
            nome: "Lo'ak",
            texto: "Se você encontrar um Tulkun isolado pelo oceano, não tenha medo. Ele é meu irmão Payakan.",
        },
        {
            id: 7,
            personagem: LOAK,
            fundo: PRAIA,
            nome: "Lo'ak",
            texto: "Vamos sair daqui antes que o Neteyam apareça para estragar a diversão.",
        },
        {
            id: 8,
            personagem: null,
            fundo: OCEANO,
            nome: null,
            texto: "*Vocês começam a nadar pelo oceano.",
        },
        {
            id: 9,
            personagem: LOAK_2,
            fundo: OCEANO,
            nome: "Lo'ak",
            texto: "Eu demorei pra me acostumar, mas nadar é bem divertido! Foi a Tsireya que me ensinou.",
        },
        {
            id: 10,
            personagem: TULKUN,
            fundo: OCEANO,
            nome: null,
            texto: "*Vocês encontram um Tulkun ferido.",
        },
        {
            id: 11,
            personagem: LOAK_2,
            fundo: OCEANO,
            nome: "Lo'ak",
            texto: "Ela é como Payakan, uma exilada. Vamos ajudá-la?",
        },
        {
            id: 12,
            personagem: "AVATAR",
            fundo: OCEANO,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `Ajudar a Tulkun ferida.`,
                    proximaCena: {
                        idPai: 12,
                        personagem: null,
                        fundo: OCEANO,
                        nome: null,
                        texto: "*Vocês retiram um arpão preso nela.",
                        proximaCena: {
                            idPai: 12,
                            personagem: LOAK_2,
                            fundo: OCEANO,
                            nome: "Lo'ak",
                            texto: "Ela gostou de você. Parece que agora você tem uma irmã de alma!",
                            proximaCena: {
                                idPai: 12,
                                personagem: TULKUN,
                                fundo: OCEANO,
                                nome: null,
                                texto: "*A Tulkun deixa você fazer carinho, e vocês se sentem conectadas. Ela vai embora, mas você sabe que vão se reencontrar.",
                            },
                        },
                    },
                },
                {
                    texto: `Não ajudar.`,
                    proximaCena: {
                        idPai: 12,
                        personagem: LOAK_2,
                        fundo: OCEANO,
                        nome: "Lo'ak",
                        texto: "Tudo bem, deixa comigo então.",
                        proximaCena: {
                            idPai: 12,
                            personagem: null,
                            fundo: OCEANO,
                            nome: null,
                            texto: "*Lo'ak retira um arpão preso nela. Ela vai embora.",
                        },
                    },
                },
            ],
        },
        {
            id: 13,
            personagem: null,
            fundo: PRAIA,
            nome: null,
            texto: "*Vocês voltam para a beira da praia.",
        },
        {
            id: 14,
            personagem: LOAK,
            fundo: PRAIA,
            nome: "Lo'ak",
            texto: "Obrigado por me acompanhar hoje. Na próxima podemos convidar a Tsireya também!",
        },
        {
            id: 15,
            personagem: LOAK,
            fundo: PRAIA,
            nome: "Lo'ak",
            texto: "Enfim, te vejo por aí. Vou indo embora porque se não meus pais vão encher meu saco.",
            isCompleted: true,
            navigateTo: "/home",
        },
    ]
}