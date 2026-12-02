const getEmail = {
    function: () => {

    },
    declaration: {
        name: "getEmail",
        description: "retorna todos os emails da caixa de entrada"
    }
}

const sendEmail = {
    function: () => {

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

const allFunctions = [ getEmail, sendEmail ];
export { allFunctions };