import type { ZodRawShape } from "zod"
import type { Tool } from "./interfaces.js"
import { z } from "zod"

interface Event {
    title: string,
    time: string,
    attendees: string[]
}

interface Calendar {
    [key: string]: Event[]
}

const calendar: Calendar = {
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

const getTodayDate: Tool = {
    function: async () => {
        const todayDate = new Date().toISOString().slice(0, 10);

        return {
            content: [{
                type: "text",
                text: todayDate
            }]
        }
    },
    declaration: {
        name: "getTodayDate",
        description: "retorna a data de hoje no formato yyyy-mm-dd"
    }
};

const getEvents: Tool = {
    function: async ( {date} ) => {
        const events = calendar[date] ?? [];

        return {
            content: [{
                type: "text",
                text: JSON.stringify(events),
            }],
            structuredContent: {
                events: events
            }
        }
    },
    declaration: {
        name: "getEvents",
        description: "retorna os eventos do calendário para um determinado dia",
        parameters: {
            date: z.string().describe("a data para qual queremos retornar os eventos, no formato yyyy-mm-dd"),
        }
    }
};

const scheduleEvent: Tool = {
    function: async ({title, date, time, attendees}) => {
        const eventList = calendar[date] ?? [];
        eventList.push({
            title: title,
            time: time,
            attendees: attendees
        })

        calendar[date] = eventList;
 
        return {
            content: [{
                type: "text",
                text: "Evento adicionado com sucesso"
            }]
        }
    }, 
    declaration: {
        name: "scheduleEvent",
        description: "Marca um novo evento na agenda",
        parameters: {
            title: z.string().describe("O titulo do evento"),
            date: z.string().describe("A data do evento, no formato yyyy-mm-dd"),
            time: z.string().describe("A hora do evento, no formato HH:MM"),
            attendees: z.array(z.string()).optional().describe("Lista de nomes de convidados para o evento")
        }
    }
};

const rescheduleEvent: Tool = {
    function: async ({title, date, newTime}) => {
        const eventList = calendar[date] ?? [];
        const eventIndex = eventList.findIndex(obj => obj.title === title);

        var result;
        if (eventIndex == -1) {
           result =  "Evento não encontrado";
        } else {
            const event = eventList[eventIndex];
            if (event) {
                event.time = newTime;
            }
            result = "Evento alterado com sucesso!"
        }

        return {
            type: "text",
            text: result
        } ;

        
    }, 
    declaration: {
        name: "rescheduleEvent",
        description: "remarca um evento na agenda",
        parameters: {
            title: z.string().describe("O titulo do evento para remarcar"),
            date: z.string().describe("A data do evento, no formato yyyy-mm-dd"),
            newTime: z.string().describe("Nova hora do evento, no formato HH:MM")
        }
    }
};

const allDefinitions = [getTodayDate, getEvents, scheduleEvent, rescheduleEvent];
export { allDefinitions };