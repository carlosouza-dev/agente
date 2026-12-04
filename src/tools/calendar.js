const calendar = {
    "2026-12-01": [
        {
            "title": "Reunião de Alinhamento da Sprint",
            "time": "09:30",
            "attendees": []
        },
        {
            "title": "Revisão de Arquitetura do Projeto",
            "time": "14:00",
            "attendees": [
                "Mariana Costa",
                "João Pedro"
            ]
        }
    ],
    "2026-12-03": [
        {
            "title": "Daily Standup",
            "time": "09:00",
            "attendees": [
                "Ana Silva",
                "Carlos Mendes",
                "Mariana Costa",
                "João Pedro"
            ]
        },
        {
            "title": "Testes de Integração com Jackson",
            "time": "15:30",
            "attendees": [
                "João Pedro",
                "Lucas Oliveira"
            ]
        }
    ],
    "2026-12-05": [
        {
            "title": "Apresentação do Protótipo",
            "time": "10:00",
            "attendees": [
                "Ana Silva",
                "Roberto Almeida",
                "Fernanda Lima"
            ]
        }
    ],
    "2026-12-10": [
        {
            "title": "Planejamento de Entrega",
            "time": "11:00",
            "attendees": [
                "Carlos Mendes",
                "Mariana Costa",
                "Fernanda Lima"
            ]
        },
        {
            "title": "Retrospectiva da Semana",
            "time": "16:45",
            "attendees": []
        }
    ]
}


const getTodayDate = {
    function: () => {
        return new Date().toISOString().slice(0, 10);
    },
    declaration: {
        name: "getTodayDate",
        description: "retorna a data de hoje no formato yyyy-mm-dd"
    }
};

const getEvents = {
    function: ( {date} ) => {
        return calendar[date] ?? [] 
    },
    declaration: {
        name: "getEvents",
        description: "retorna os eventos do calendário para um determinado dia",
        parameters: {
            type: "OBJECT",
            properties: {
                date: {
                    type: "STRING",
                    description: "a data para qual queremos retornar os eventos, no formato yyyy-mm-dd"
                }
            },
            required: ["date"]
        }
    }
};

const scheduleEvent = {
    function: ({title, date, time, attendees}) => {
        const eventList = calendar[date] ?? [];
        eventList.push({
            title: title,
            time: time,
            attendees: attendees
        })

        calendar[date] = eventList;

        return "Evento adicionado com sucesso"
    }, 
    declaration: {
        name: "scheduleEvent",
        description: "Marca um novo evento na agenda",
        parameters: {
            type: "OBJECT",
            properties: {
                title: {
                    type: "STRING",
                    description: "O titulo do evento",
                },
                date: {
                    type: "STRING",
                    description: "A data do evento, no formato yyyy-mm-dd"
                },
                time: {
                    type: "STRING",
                    description: "A hora do evento, no formato HH:MM"
                },
                attendees: {
                    type: "ARRAY",
                    items: { type: "STRING" },
                    description: "Lista de nomes de convidados para o evento"
                }
            },
            required: ["title", "date", "time"]
        }
    }
};

const rescheduleEvent = {
    function: ({title, date, newTime}) => {
        const eventList = calendar[date] ?? [];
        const eventIndex = eventList.findIndex(obj => obj.title === title);

        if (eventIndex == -1) {
            return "Evento não encontrado";
        }
        
        calendar[date][eventIndex].time = newTime;
        return "Evento alterado com sucesso!";
    }, 
    declaration: {
        name: "rescheduleEvent",
        description: "remarca um evento na agenda",
        parameters: {
            type: "OBJECT",
            properties: {
                title: {
                    type: "STRING",
                    description: "O titulo do evento para remarcar",
                },
                date: {
                    type: "STRING",
                    description: "A data do evento, no formato yyyy-mm-dd"
                },
                newTime: {
                    type: "STRING",
                    description: "Nova hora do evento, no formato HH:MM"
                },
            },
            required: ["title", "date", "newTime"]
        }
    }
};

const allDefinitions = [getTodayDate, getEvents, scheduleEvent, rescheduleEvent];
export { allDefinitions };