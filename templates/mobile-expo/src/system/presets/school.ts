import type { Localized, System } from '../types'

/** Sample data. Replace it with your API. */
export default {
  name: {
    'pt-BR': 'Escola',
    en: 'School',
    es: 'Escuela',
  },
  description: {
    'pt-BR': 'Acompanhe alunos, turmas e matrículas.',
    en: 'Follow students, classes and enrollments.',
    es: 'Sigue alumnos, clases y matrículas.',
  },
  theme: 'indigo',
  dashboard: {
    attention: {
      headline: {
        many: {
          'pt-BR': '{n} famílias esperam resposta',
          en: '{n} families are waiting for an answer',
          es: '{n} familias esperan respuesta',
        },
        one: {
          'pt-BR': '1 família espera resposta',
          en: '1 family is waiting for an answer',
          es: '1 familia espera respuesta',
        },
        none: {
          'pt-BR': 'Todas as famílias foram respondidas',
          en: 'Every family has an answer',
          es: 'Todas las familias tienen respuesta',
        },
      },
      done: {
        'pt-BR': 'Nenhuma mensagem pendente.',
        en: 'No messages left.',
        es: 'Ningún mensaje pendiente.',
      },
      action: {
        'pt-BR': 'Marcar como respondida',
        en: 'Mark as answered',
        es: 'Marcar como respondida',
      },
      solved: {
        'pt-BR': 'família respondida',
        en: 'family answered',
        es: 'familia respondida',
      },
      items: [
        {
          id: 'a1',
          title: {
            'pt-BR': 'Família de Alice Nogueira',
            en: 'Family of Alice Nogueira',
            es: 'Familia de Alice Nogueira',
          },
          detail: {
            'pt-BR': 'Dúvida sobre a matrícula do 6º ano, hoje às 8h',
            en: 'Question about 6th grade enrollment, today at 8 am',
            es: 'Duda sobre la matrícula de 6º, hoy a las 8h',
          },
        },
        {
          id: 'a2',
          title: {
            'pt-BR': 'Família de Davi Torres',
            en: 'Family of Davi Torres',
            es: 'Familia de Davi Torres',
          },
          detail: {
            'pt-BR': 'Pediu reunião com a coordenação, ontem às 17h',
            en: 'Asked to meet the coordinator, yesterday at 5 pm',
            es: 'Pidió reunión con la coordinación, ayer a las 17h',
          },
        },
      ],
    },
    kpis: [
      {
        label: {
          'pt-BR': 'Matrículas para 2027',
          en: 'Enrollments for 2027',
          es: 'Matrículas para 2027',
        },
        unit: 'count',
        current: 312,
        previous: 287,
        goal: 330,
      },
      {
        label: {
          'pt-BR': 'Presença média',
          en: 'Average attendance',
          es: 'Asistencia media',
        },
        unit: 'percent',
        current: 91,
        previous: 90,
        goal: 92,
      },
      {
        label: {
          'pt-BR': 'Mensalidades em atraso',
          en: 'Late fees',
          es: 'Cuotas atrasadas',
        },
        unit: 'percent',
        current: 3,
        previous: 5,
        goal: 4,
        lowerIsBetter: true,
      },
    ],
    trend: {
      subject: {
        'pt-BR': 'Alunos ausentes por dia, comparados com a semana anterior',
        en: 'Absent students per day, compared with last week',
        es: 'Alumnos ausentes por día, comparados con la semana anterior',
      },
      noun: {
        'pt-BR': 'das ausências',
        en: 'of absences',
        es: 'de las ausencias',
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
          current: 22,
          previous: 29,
        },
        {
          label: {
            'pt-BR': 'Terça',
            en: 'Tuesday',
            es: 'Martes',
          },
          current: 31,
          previous: 28,
        },
        {
          label: {
            'pt-BR': 'Quarta',
            en: 'Wednesday',
            es: 'Miércoles',
          },
          current: 25,
          previous: 35,
        },
        {
          label: {
            'pt-BR': 'Quinta',
            en: 'Thursday',
            es: 'Jueves',
          },
          current: 38,
          previous: 34,
        },
        {
          label: {
            'pt-BR': 'Sexta',
            en: 'Friday',
            es: 'Viernes',
          },
          current: 47,
          previous: 41,
        },
      ],
    },
    ranking: {
      subject: {
        'pt-BR': 'Alunos por etapa',
        en: 'Students per stage',
        es: 'Alumnos por etapa',
      },
      unit: 'count',
      bars: [
        {
          label: {
            'pt-BR': 'Fundamental 1',
            en: 'Elementary',
            es: 'Primaria',
          },
          value: 128,
        },
        {
          label: {
            'pt-BR': 'Fundamental 2',
            en: 'Middle school',
            es: 'Secundaria',
          },
          value: 104,
        },
        {
          label: {
            'pt-BR': 'Infantil',
            en: 'Preschool',
            es: 'Infantil',
          },
          value: 80,
        },
      ],
    },
  },
  records: {
    label: {
      'pt-BR': 'Alunos',
      en: 'Students',
      es: 'Alumnos',
    },
    title: {
      'pt-BR': 'Alunos',
      en: 'Students',
      es: 'Alumnos',
    },
    hint: {
      'pt-BR': 'Busque, filtre por situação e abra os detalhes.',
      en: 'Search, filter by status and open the details.',
      es: 'Busca, filtra por estado y abre los detalles.',
    },
    singular: {
      'pt-BR': 'Aluno',
      en: 'Student',
      es: 'Alumno',
    },
    searchLabel: {
      'pt-BR': 'Buscar por aluno ou turma',
      en: 'Search by student or class',
      es: 'Buscar por alumno o clase',
    },
    fields: [
      {
        key: 'guardian',
        label: {
          'pt-BR': 'Responsável',
          en: 'Owner',
          es: 'Responsable',
        },
      },
      {
        key: 'average',
        label: {
          'pt-BR': 'Média geral',
          en: 'Average grade',
          es: 'Promedio general',
        },
        unit: 'count',
      },
      {
        key: 'presence',
        label: {
          'pt-BR': 'Presença',
          en: 'Attendance',
          es: 'Asistencia',
        },
        unit: 'percent',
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
        id: 'watch',
        label: {
          'pt-BR': 'Acompanhar',
          en: 'Needs support',
          es: 'Acompañar',
        },
        plural: {
          'pt-BR': 'Para acompanhar',
          en: 'Need support',
          es: 'Por acompañar',
        },
        tone: 'waiting',
      },
      {
        id: 'pending',
        label: {
          'pt-BR': 'Documento pendente',
          en: 'Document missing',
          es: 'Documento pendiente',
        },
        plural: {
          'pt-BR': 'Com pendência',
          en: 'Missing documents',
          es: 'Con pendientes',
        },
        tone: 'bad',
      },
    ],
    rows: [
      {
        id: 'r1',
        name: 'Alice Nogueira',
        detail: {
          'pt-BR': '5º ano B',
          en: '5th grade B',
          es: '5º B',
        },
        status: 'ok',
        values: {
          guardian: 'Paula Nogueira',
          average: 8.7,
          presence: 96,
        },
      },
      {
        id: 'r2',
        name: 'Davi Torres',
        detail: {
          'pt-BR': '7º ano A',
          en: '7th grade A',
          es: '7º A',
        },
        status: 'watch',
        values: {
          guardian: 'Marcos Torres',
          average: 6.1,
          presence: 84,
        },
      },
      {
        id: 'r3',
        name: 'Lara Pontes',
        detail: {
          'pt-BR': '3º ano A',
          en: '3rd grade A',
          es: '3º A',
        },
        status: 'ok',
        values: {
          guardian: 'Júlia Pontes',
          average: 9.2,
          presence: 98,
        },
      },
      {
        id: 'r4',
        name: 'Miguel Arruda',
        detail: {
          'pt-BR': '8º ano B',
          en: '8th grade B',
          es: '8º B',
        },
        status: 'pending',
        values: {
          guardian: 'Sônia Arruda',
          average: 7.4,
          presence: 91,
        },
      },
      {
        id: 'r5',
        name: 'Nina Castelo',
        detail: {
          'pt-BR': '2º ano C',
          en: '2nd grade C',
          es: '2º C',
        },
        status: 'ok',
        values: {
          guardian: 'Rui Castelo',
          average: 8.9,
          presence: 94,
        },
      },
      {
        id: 'r6',
        name: 'Pedro Vidal',
        detail: {
          'pt-BR': '7º ano A',
          en: '7th grade A',
          es: '7º A',
        },
        status: 'watch',
        values: {
          guardian: 'Elisa Vidal',
          average: 5.8,
          presence: 79,
        },
      },
    ],
  },
  board: {
    label: {
      'pt-BR': 'Matrículas',
      en: 'Enrollments',
      es: 'Matrículas',
    },
    headline: {
      'pt-BR': '{n} matrículas em andamento',
      en: '{n} enrollments in progress',
      es: '{n} matrículas en curso',
    },
    unit: 'count',
    stages: [
      {
        id: 'visit',
        label: {
          'pt-BR': 'Visita marcada',
          en: 'Visit booked',
          es: 'Visita agendada',
        },
      },
      {
        id: 'documents',
        label: {
          'pt-BR': 'Documentos',
          en: 'Documents',
          es: 'Documentos',
        },
      },
      {
        id: 'contract',
        label: {
          'pt-BR': 'Contrato',
          en: 'Contract',
          es: 'Contrato',
        },
      },
      {
        id: 'done',
        label: {
          'pt-BR': 'Matriculado',
          en: 'Enrolled',
          es: 'Matriculado',
        },
      },
    ],
    cards: [
      {
        id: 'c1',
        title: {
          'pt-BR': 'Família Sampaio',
          en: 'Sampaio family',
          es: 'Familia Sampaio',
        },
        detail: {
          'pt-BR': '1 vaga, 1º ano',
          en: '1 place, 1st grade',
          es: '1 plaza, 1º',
        },
        stage: 'visit',
        value: 1,
      },
      {
        id: 'c2',
        title: {
          'pt-BR': 'Família Queiroz',
          en: 'Queiroz family',
          es: 'Familia Queiroz',
        },
        detail: {
          'pt-BR': '2 vagas, 4º e 6º ano',
          en: '2 places, 4th and 6th grade',
          es: '2 plazas, 4º y 6º',
        },
        stage: 'visit',
        value: 2,
      },
      {
        id: 'c3',
        title: {
          'pt-BR': 'Família Bastos',
          en: 'Bastos family',
          es: 'Familia Bastos',
        },
        detail: {
          'pt-BR': '1 vaga, infantil',
          en: '1 place, preschool',
          es: '1 plaza, infantil',
        },
        stage: 'documents',
        value: 1,
      },
      {
        id: 'c4',
        title: {
          'pt-BR': 'Família Nogueira',
          en: 'Nogueira family',
          es: 'Familia Nogueira',
        },
        detail: {
          'pt-BR': '1 vaga, 6º ano',
          en: '1 place, 6th grade',
          es: '1 plaza, 6º',
        },
        stage: 'contract',
        value: 1,
      },
      {
        id: 'c5',
        title: {
          'pt-BR': 'Família Rangel',
          en: 'Rangel family',
          es: 'Familia Rangel',
        },
        detail: {
          'pt-BR': '1 vaga, 2º ano',
          en: '1 place, 2nd grade',
          es: '1 plaza, 2º',
        },
        stage: 'done',
        value: 1,
      },
    ],
  },
  bookings: {
    label: {
      'pt-BR': 'Visitas',
      en: 'Visits',
      es: 'Visitas',
    },
    title: {
      'pt-BR': 'Agende uma visita',
      en: 'Schedule a visit',
      es: 'Agenda una visita',
    },
    hint: {
      'pt-BR': 'Informe a família, o dia e a hora.',
      en: 'Enter the family, the day and the time.',
      es: 'Indica la familia, el día y la hora.',
    },
  },
} satisfies Localized<System>
