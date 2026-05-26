import NETEYAM from "../../assets/img/characters/neteyam.png"
import IKRAM from "../../assets/img/characters/ikram.png"
import PANDORA from "../../assets/img/backgrounds/pandora_3.png"
import PANDORA_2 from "../../assets/img/backgrounds/pandora_4.png"

export const NETEYAM_EVENTO = {
    id: 11,
    titulo: "Neteyam",
    img: NETEYAM,
    cenas: [
        {
            id: 1,
            personagem: NETEYAM,
            fundo: PANDORA,
            nome: "Neteyam",
            texto: "Ei, sou o Neteyam. Mantenha a cabeça baixa e me siga.",
        },
        {
            id: 2,
            personagem: NETEYAM,
            fundo: PANDORA,
            nome: "Neteyam",
            texto: "Meu pai me ensinou a vigiar o perímetro. Se você estiver comigo, estará segura.",
        },
        {
            id: 3,
            personagem: NETEYAM,
            fundo: PANDORA,
            nome: "Neteyam",
            texto: "Não vacile agora. Um guerreiro precisa estar pronto para qualquer surpresa na floresta.",
        },
        {
            id: 4,
            personagem: NETEYAM,
            fundo: PANDORA,
            nome: "Neteyam",
            texto: "Precisamos ser rápidos, o Lo'ak adora se meter em encrenca e preciso ficar de olho nele também.",
        },
        {
            id: 5,
            personagem: NETEYAM,
            fundo: PANDORA,
            nome: "Neteyam",
            texto: "Já sei, que tal um voo em um Ikran para vigiar o local pelo alto.",
        },
        {
            id: 6,
            personagem: "AVATAR",
            fundo: PANDORA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `"Claro, vamos nessa!`,
                    proximaCena: {
                        idPai: 9,
                        personagem: null,
                        fundo: PANDORA,
                        nome: null,
                        texto: "*Você sobe em seu Ikran.",
                    }
                },
                {
                    texto: `"Eu ainda não tenho um Ikran..."`,
                    proximaCena: {
                        idPai: 6,
                        personagem: NETEYAM,
                        fundo: PANDORA,
                        nome: "Neteyam",
                        texto: "O que? Você não tem um? Então vamos domar o seu primeiro!",
                    },
                },
                {
                    texto: `"Não, valeu. Não quero voar em uma criatura dessas."`,
                    proximaCena: {
                        idPai: 6,
                        personagem: NETEYAM,
                        fundo: PANDORA,
                        nome: "Neteyam",
                        texto: "Bom, você que tá perdendo. Voar é a melhor das sensações! Se mudar de ideia, fala comigo!",
                        navigateTo: "/home",
                    }
                },
            ],
        },
        {
            id: 7,
            personagem: NETEYAM,
            fundo: PANDORA_2,
            nome: "Neteyam",
            texto: "Olhe lá, aquele parece estar te chamando. Tente domá-lo.",
        },
        {
            id: 8,
            personagem: null,
            fundo: PANDORA_2,
            nome: "Tutorial",
            texto: "Aperte o botão vermelho para aumentar o progresso. Complete a barra de progresso até o final do temporizador para ter sucesso.",
        },
        {
            id: 9,
            personagem: IKRAM,
            fundo: PANDORA_2,
            nome: null,
            texto: null,
            tempo: 15,
            objetivo: 100,
            resultado: {
                cenaSucesso: {
                    idPai: 9,
                    personagem: NETEYAM,
                    fundo: PANDORA_2,
                    nome: "Neteyam",
                    texto: "Você mandou muito bem! Que tal um voo juntos pra comemorar?",
                },
                cenaFalha: {
                    idPai: 9,
                    personagem: NETEYAM,
                    fundo: PANDORA_2,
                    nome: "Neteyam",
                    texto: "Que pena, você tava quase lá. Mas da próxima você consegue, eu confio nisso!",
                    proximaCena: {
                        idPai: 9,
                        personagem: NETEYAM,
                        fundo: PANDORA_2,
                        nome: "Neteyam",
                        texto: "Vou indo nessa, se a gente se trombar de novo, quem sabe podemos tentar uma outra vez!",
                        navigateTo: "/home",
                    },
                },
            }
        },
        {
            id: 10,
            personagem: NETEYAM,
            fundo: PANDORA_2,
            nome: null,
            texto: "*Vocês voam juntos até o sol começar a se pôr.",
        },
        {
            id: 11,
            personagem: NETEYAM,
            fundo: PANDORA,
            nome: "Neteyam",
            texto: "Isso foi bem divertido! Mas eu preciso ir indo, meus irmãos não vivem sem mim hahaha.",
        },
        {
            id: 12,
            personagem: NETEYAM,
            fundo: PANDORA,
            nome: "Neteyam",
            texto: "Espero que a gente se trombe por ai de novo.",
            isCompleted: true,
            navigateTo: "/home",
        },
    ]
}