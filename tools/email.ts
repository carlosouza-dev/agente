import { z } from "zod";
import type { Tool } from "./interfaces.js";

interface Email {
    sender: string,
    message: string
}

const inbox: Email[] = [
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

const getEmail: Tool = {
    function: async () => {
        return {
            content: [{
                type: "text",
                text: JSON.stringify(inbox)
            }],
            structuredContent: {
                inbox: inbox
            }
        }
    },
    declaration: {
        name: "getEmail",
        description: "retorna todos os emails da caixa de entrada"
    }
}

const sendEmail: Tool = {
    function: ({ contact, message }: { contact: string; message: string }) => {
        return {
            content: {
                type: "text",
                text: `**Email enviado para ${contact}: ${message}`
            }
        }
    },
    declaration: {
        name: "sendEmail",
        description: "envia um email para um contato",
        parameters: ({
            contact: z.string().describe("o nome do contato para enviar a messagem"),
            message: z.string().describe("a mensagem a ser enviada")
        })  
    }
}


const allDefinitions = [ getEmail, sendEmail ];
export { allDefinitions };