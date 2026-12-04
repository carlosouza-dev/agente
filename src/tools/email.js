const inbox = [
    {
        sender: "joao.silva@email.com",
        message: "Oi, tudo bem? Vamos marcar a reunião para amanhã?"
    },
    {
        sender: "maria.santos@email.com",
        message: "Segue o relatório mensal que te enviei."
    },
    {
        sender: "tiago.cost@email.com",
        message: "O sistema estará em manutenção na próxima semana. Ficarei fora por alguns dias."
    },
    {
        sender: "carol.lima@email.com",
        message: "Consegui aprovar o orçamento do projeto. Vamos começar na segunda?"
    },
    {
        sender: "suporte@empresa.com",
        message: "Seu ticket #1234 foi resolvido. Qualquer dúvida, estamos à disposição."
    }
];

const getEmail = {
    function: () => {
        return inbox;
    },
    declaration: {
        name: "getEmail",
        description: "retorna todos os emails da caixa de entrada"
    }
}

const sendEmail = {
    function: ({ contact, message }) => {
        console.log(`**Email enviado para ${contact}: ${message}`);
        return "Email enviado"
    },
    declaration: {
        name: "sendEmail",
        description: "envia um email para um determinado contato",
        parameters: {
            type: "OBJECT",
            properties: {
                contact: {
                    type: "STRING",
                    description: "o nome do contato para enviar a messagem"
                },
                message: {
                    type: "STRING",
                    description: "a mensagem a ser enviada"
                }
            },
            required: ["contact", "message"]
        }
    }
}

const allDefinitions = [ getEmail, sendEmail ];
export { allDefinitions };