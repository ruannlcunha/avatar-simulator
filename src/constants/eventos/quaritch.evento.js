import QUARITCH from "../../assets/img/characters/quaritch.png"
import QUARITCH_2 from "../../assets/img/characters/quaritch_2.png"
import PANDORA from "../../assets/img/backgrounds/pandora_2.jpeg"

export const QUARITCH_EVENTO = {
    id: 8,
    titulo: "Coronel Quaritch",
    img: QUARITCH,
    cenas: [
        {
            id: 1,
            personagem: QUARITCH,
            fundo: PANDORA,
            nome: "Coronel Quaritch",
            texto: "Olha só o que temos aqui. Mais um soldado brincando de nativo.",
        },
        {
            id: 2,
            personagem: QUARITCH,
            fundo: PANDORA,
            nome: "Coronel Quaritch",
            texto: "Você pode ter esse corpo azul agora, mas a sua mente ainda pertence à Corporação.",
        },
        {
            id: 3,
            personagem: QUARITCH,
            fundo: PANDORA,
            nome: "Coronel Quaritch",
            texto: "Eu voltei dos mortos para terminar um trabalho, e ninguém vai ficar no meu caminho.",
        },
        {
            id: 4,
            personagem: QUARITCH,
            fundo: PANDORA,
            nome: "Coronel Quaritch",
            texto: "Você tem uma escolha: colabore com a RDA ou seja esmagado por ela.",
        },
        {
            id: 5,
            personagem: "AVATAR",
            fundo: PANDORA,
            nome: "Escolha:",
            escolhas: [
                {
                    texto: `"Ninguém manda em mim, Quaritch." *Confrontar ele.`
                },
                {
                    texto: `"Claro Coronel, eu vou colaborar..."`,
                    proximaCena: {
                        idPai: 5,
                        personagem: QUARITCH,
                        fundo: PANDORA,
                        nome: "Coronel Quaritch",
                        texto: "Isso mesmo agente, continue fiel à Corporação e uma mocinha frágil como você não irá se machucar.",
                        navigateTo: "/home",
                    }
                },
            ],
        },
        {
            id: 6,
            personagem: QUARITCH,
            fundo: PANDORA,
            nome: "Coronel Quaritch",
            texto: "O tempo de diplomacia acabou. Vamos ver do que você é feita no campo de batalha.",
        },
        {
            id: 7,
            personagem: null,
            fundo: PANDORA,
            nome: "Tutorial",
            texto: "Aperte o botão vermelho para aumentar o progresso. Complete a barra de progresso até o final do temporizador para ter sucesso.",
        },
        {
            id: 8,
            personagem: QUARITCH_2,
            fundo: PANDORA,
            nome: null,
            texto: null,
            tempo: 20,
            objetivo: 100,
            resultado: {
                cenaSucesso: {
                    idPai: 8,
                    personagem: QUARITCH,
                    fundo: PANDORA,
                    nome: "Coronel Quaritch",
                    texto: "Droga, você pode ter me derrotado hoje, mas amanhã é um outro dia. Você e Sully estão na minha lista negra.",
                    isCompleted: true,
                    navigateTo: "/home",
                },
                cenaFalha: {
                    idPai: 8,
                    personagem: QUARITCH,
                    fundo: PANDORA,
                    nome: "Coronel Quaritch",
                    texto: "Você é fraca agente. Tente de novo quando for melhor treinada.",
                    navigateTo: "/home",
                },
            }
        },
    ]
}