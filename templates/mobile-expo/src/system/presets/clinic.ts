import type { Localized, System } from '../types'

/** Sample data. Replace it with your API. */
export default {
  name: {
    'pt-BR': 'Clínica',
    en: 'Clinic',
    es: 'Clínica',
  },
  description: {
    'pt-BR': 'Organize pacientes, consultas e retornos.',
    en: 'Organize patients, appointments and follow-ups.',
    es: 'Organiza pacientes, consultas y controles.',
  },
  theme: 'sky',
  dashboard: {
    attention: {
      headline: {
        many: {
          'pt-BR': '{n} consultas de amanhã sem confirmação',
          en: '{n} appointments tomorrow are not confirmed',
          es: '{n} consultas de mañana sin confirmar',
        },
        one: {
          'pt-BR': '1 consulta de amanhã sem confirmação',
          en: '1 appointment tomorrow is not confirmed',
          es: '1 consulta de mañana sin confirmar',
        },
        none: {
          'pt-BR': 'Agenda de amanhã confirmada',
          en: 'Tomorrow is fully confirmed',
          es: 'Agenda de mañana confirmada',
        },
      },
      done: {
        'pt-BR': 'Todos os pacientes de amanhã confirmaram.',
        en: 'Every patient for tomorrow has confirmed.',
        es: 'Todos los pacientes de mañana confirmaron.',
      },
      action: {
        'pt-BR': 'Marcar como confirmada',
        en: 'Mark as confirmed',
        es: 'Marcar como confirmada',
      },
      solved: {
        'pt-BR': 'confirmada',
        en: 'confirmed',
        es: 'confirmada',
      },
      items: [
        {
          id: 'a1',
          title: 'Helena Prado',
          detail: {
            'pt-BR': 'Dermatologia, amanhã às 8h30',
            en: 'Dermatology, tomorrow at 8:30 am',
            es: 'Dermatología, mañana a las 8h30',
          },
        },
        {
          id: 'a2',
          title: 'Otávio Lins',
          detail: {
            'pt-BR': 'Cardiologia, amanhã às 10h',
            en: 'Cardiology, tomorrow at 10 am',
            es: 'Cardiología, mañana a las 10h',
          },
        },
      ],
    },
    kpis: [
      {
        label: {
          'pt-BR': 'Consultas da semana',
          en: 'Appointments this week',
          es: 'Consultas de la semana',
        },
        unit: 'count',
        current: 190,
        previous: 183,
        goal: 180,
      },
      {
        label: {
          'pt-BR': 'Faltas',
          en: 'Missed appointments',
          es: 'Ausencias',
        },
        unit: 'percent',
        current: 9,
        previous: 12,
        goal: 8,
        lowerIsBetter: true,
      },
      {
        label: {
          'pt-BR': 'Retornos marcados',
          en: 'Follow-ups booked',
          es: 'Controles agendados',
        },
        unit: 'count',
        current: 46,
        previous: 41,
        goal: 45,
      },
    ],
    trend: {
      subject: {
        'pt-BR': 'Consultas por dia, comparadas com a semana anterior',
        en: 'Appointments per day, compared with last week',
        es: 'Consultas por día, comparadas con la semana anterior',
      },
      noun: {
        'pt-BR': 'das consultas',
        en: 'of appointments',
        es: 'de las consultas',
      },
      unit: 'count',
      periods: {
        current: {
          'pt-BR': 'Esta semana',
          en: 'This week',
          es: 'Esta semana',
        },
        previous: {
          'pt-BR': 'Semana anterior',
          en: 'Last week',
          es: 'Semana anterior',
        },
      },
      points: [
        {
          label: {
            'pt-BR': 'Segunda',
            en: 'Monday',
            es: 'Lunes',
          },
          current: 38,
          previous: 34,
        },
        {
          label: {
            'pt-BR': 'Terça',
            en: 'Tuesday',
            es: 'Martes',
          },
          current: 42,
          previous: 40,
        },
        {
          label: {
            'pt-BR': 'Quarta',
            en: 'Wednesday',
            es: 'Miércoles',
          },
          current: 35,
          previous: 37,
        },
        {
          label: {
            'pt-BR': 'Quinta',
            en: 'Thursday',
            es: 'Jueves',
          },
          current: 44,
          previous: 39,
        },
        {
          label: {
            'pt-BR': 'Sexta',
            en: 'Friday',
            es: 'Viernes',
          },
          current: 31,
          previous: 33,
        },
      ],
    },
    ranking: {
      subject: {
        'pt-BR': 'Consultas por especialidade nesta semana',
        en: 'Appointments per specialty this week',
        es: 'Consultas por especialidad esta semana',
      },
      unit: 'count',
      bars: [
        {
          label: {
            'pt-BR': 'Clínica geral',
            en: 'General practice',
            es: 'Medicina general',
          },
          value: 68,
        },
        {
          label: {
            'pt-BR': 'Dermatologia',
            en: 'Dermatology',
            es: 'Dermatología',
          },
          value: 49,
        },
        {
          label: {
            'pt-BR': 'Cardiologia',
            en: 'Cardiology',
            es: 'Cardiología',
          },
          value: 41,
        },
        {
          label: {
            'pt-BR': 'Nutrição',
            en: 'Nutrition',
            es: 'Nutrición',
          },
          value: 32,
        },
      ],
    },
  },
  records: {
    label: {
      'pt-BR': 'Pacientes',
      en: 'Patients',
      es: 'Pacientes',
    },
    title: {
      'pt-BR': 'Pacientes',
      en: 'Patients',
      es: 'Pacientes',
    },
    hint: {
      'pt-BR': 'Busque, filtre por situação e abra os detalhes.',
      en: 'Search, filter by status and open the details.',
      es: 'Busca, filtra por estado y abre los detalles.',
    },
    singular: {
      'pt-BR': 'Paciente',
      en: 'Patient',
      es: 'Paciente',
    },
    searchLabel: {
      'pt-BR': 'Buscar por nome ou especialidade',
      en: 'Search by name or specialty',
      es: 'Buscar por nombre o especialidad',
    },
    fields: [
      {
        key: 'last',
        label: {
          'pt-BR': 'Última consulta',
          en: 'Last appointment',
          es: 'Última consulta',
        },
        unit: 'date',
      },
      {
        key: 'next',
        label: {
          'pt-BR': 'Próxima consulta',
          en: 'Next appointment',
          es: 'Próxima consulta',
        },
        unit: 'date',
      },
      {
        key: 'visits',
        label: {
          'pt-BR': 'Consultas em 2026',
          en: 'Appointments in 2026',
          es: 'Consultas en 2026',
        },
        unit: 'count',
      },
    ],
    statuses: [
      {
        id: 'ok',
        label: {
          'pt-BR': 'Em dia',
          en: 'Up to date',
          es: 'Al día',
        },
        plural: {
          'pt-BR': 'Em dia',
          en: 'Up to date',
          es: 'Al día',
        },
        tone: 'good',
      },
      {
        id: 'return',
        label: {
          'pt-BR': 'Retorno pendente',
          en: 'Follow-up due',
          es: 'Control pendiente',
        },
        plural: {
          'pt-BR': 'Com retorno pendente',
          en: 'Follow-up due',
          es: 'Con control pendiente',
        },
        tone: 'waiting',
      },
      {
        id: 'away',
        label: {
          'pt-BR': 'Sem consulta',
          en: 'No appointment',
          es: 'Sin consulta',
        },
        plural: {
          'pt-BR': 'Sem consulta',
          en: 'No appointment',
          es: 'Sin consulta',
        },
        tone: 'quiet',
      },
    ],
    rows: [
      {
        id: 'r1',
        name: 'Helena Prado',
        detail: {
          'pt-BR': 'Dermatologia',
          en: 'Dermatology',
          es: 'Dermatología',
        },
        status: 'ok',
        values: {
          last: '2026-12-10',
          next: '2026-12-24',
          visits: 4,
        },
      },
      {
        id: 'r2',
        name: 'Otávio Lins',
        detail: {
          'pt-BR': 'Cardiologia',
          en: 'Cardiology',
          es: 'Cardiología',
        },
        status: 'ok',
        values: {
          last: '2026-11-18',
          next: '2026-12-24',
          visits: 6,
        },
      },
      {
        id: 'r3',
        name: 'Marina Teles',
        detail: {
          'pt-BR': 'Nutrição',
          en: 'Nutrition',
          es: 'Nutrición',
        },
        status: 'return',
        values: {
          last: '2026-11-05',
          next: {
            'pt-BR': 'Não marcada',
            en: 'Not booked',
            es: 'Sin agendar',
          },
          visits: 3,
        },
      },
      {
        id: 'r4',
        name: 'Renato Aguiar',
        detail: {
          'pt-BR': 'Clínica geral',
          en: 'General practice',
          es: 'Medicina general',
        },
        status: 'ok',
        values: {
          last: '2026-12-21',
          next: '2027-01-20',
          visits: 2,
        },
      },
      {
        id: 'r5',
        name: 'Cecília Barros',
        detail: {
          'pt-BR': 'Cardiologia',
          en: 'Cardiology',
          es: 'Cardiología',
        },
        status: 'return',
        values: {
          last: '2026-10-30',
          next: {
            'pt-BR': 'Não marcada',
            en: 'Not booked',
            es: 'Sin agendar',
          },
          visits: 5,
        },
      },
      {
        id: 'r6',
        name: 'Ivan Moreira',
        detail: {
          'pt-BR': 'Clínica geral',
          en: 'General practice',
          es: 'Medicina general',
        },
        status: 'away',
        values: {
          last: '2026-02-12',
          next: {
            'pt-BR': 'Não marcada',
            en: 'Not booked',
            es: 'Sin agendar',
          },
          visits: 1,
        },
      },
    ],
  },
  bookings: {
    label: {
      'pt-BR': 'Consultas',
      en: 'Appointments',
      es: 'Consultas',
    },
    title: {
      'pt-BR': 'Marque uma consulta',
      en: 'Book an appointment',
      es: 'Agenda una consulta',
    },
    hint: {
      'pt-BR': 'Informe o paciente, o dia e a hora.',
      en: 'Enter the patient, the day and the time.',
      es: 'Indica el paciente, el día y la hora.',
    },
  },
} satisfies Localized<System>
