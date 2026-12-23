import type { Localized, System } from '../types'

/** Sample data. Replace it with your API. */
export default {
  name: {
    'pt-BR': 'Projetos',
    en: 'Projects',
    es: 'Proyectos',
  },
  description: {
    'pt-BR': 'Planeje a semana, distribua tarefas e acompanhe entregas.',
    en: 'Plan the week, share tasks and follow deliveries.',
    es: 'Planifica la semana, reparte tareas y sigue entregas.',
  },
  theme: 'plum',
  dashboard: {
    attention: {
      headline: {
        many: {
          'pt-BR': '{n} entregas esperam aprovação',
          en: '{n} deliveries are waiting for approval',
          es: '{n} entregas esperan aprobación',
        },
        one: {
          'pt-BR': '1 entrega espera aprovação',
          en: '1 delivery is waiting for approval',
          es: '1 entrega espera aprobación',
        },
        none: {
          'pt-BR': 'Todas as entregas foram aprovadas',
          en: 'Every delivery is approved',
          es: 'Todas las entregas aprobadas',
        },
      },
      done: {
        'pt-BR': 'Nenhuma aprovação pendente.',
        en: 'No approvals left.',
        es: 'Ninguna aprobación pendiente.',
      },
      action: {
        'pt-BR': 'Aprovar entrega',
        en: 'Approve delivery',
        es: 'Aprobar entrega',
      },
      solved: {
        'pt-BR': 'aprovada',
        en: 'approved',
        es: 'aprobada',
      },
      items: [
        {
          id: 'a1',
          title: {
            'pt-BR': 'Protótipo do aplicativo',
            en: 'App prototype',
            es: 'Prototipo de la aplicación',
          },
          detail: {
            'pt-BR': 'Projeto Rota, enviado por Lia ontem',
            en: 'Rota project, sent by Lia yesterday',
            es: 'Proyecto Rota, enviado por Lia ayer',
          },
        },
        {
          id: 'a2',
          title: {
            'pt-BR': 'Relatório de pesquisa',
            en: 'Research report',
            es: 'Informe de investigación',
          },
          detail: {
            'pt-BR': 'Projeto Foco, enviado por Ivo hoje',
            en: 'Foco project, sent by Ivo today',
            es: 'Proyecto Foco, enviado por Ivo hoy',
          },
        },
      ],
    },
    kpis: [
      {
        label: {
          'pt-BR': 'Tarefas concluídas',
          en: 'Tasks done',
          es: 'Tareas terminadas',
        },
        unit: 'count',
        current: 57,
        previous: 49,
        goal: 55,
      },
      {
        label: {
          'pt-BR': 'Entregas no prazo',
          en: 'Deliveries on time',
          es: 'Entregas a tiempo',
        },
        unit: 'percent',
        current: 88,
        previous: 91,
        goal: 90,
      },
      {
        label: {
          'pt-BR': 'Horas extras',
          en: 'Overtime',
          es: 'Horas extra',
        },
        unit: 'hours',
        current: 6,
        previous: 11,
        goal: 8,
        lowerIsBetter: true,
      },
    ],
    trend: {
      subject: {
        'pt-BR': 'Tarefas concluídas por dia, comparadas com a semana anterior',
        en: 'Tasks done per day, compared with last week',
        es: 'Tareas terminadas por día, comparadas con la semana anterior',
      },
      noun: {
        'pt-BR': 'das tarefas',
        en: 'of tasks',
        es: 'de las tareas',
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
          current: 9,
          previous: 8,
        },
        {
          label: {
            'pt-BR': 'Terça',
            en: 'Tuesday',
            es: 'Martes',
          },
          current: 12,
          previous: 11,
        },
        {
          label: {
            'pt-BR': 'Quarta',
            en: 'Wednesday',
            es: 'Miércoles',
          },
          current: 8,
          previous: 10,
        },
        {
          label: {
            'pt-BR': 'Quinta',
            en: 'Thursday',
            es: 'Jueves',
          },
          current: 13,
          previous: 9,
        },
        {
          label: {
            'pt-BR': 'Sexta',
            en: 'Friday',
            es: 'Viernes',
          },
          current: 15,
          previous: 11,
        },
      ],
    },
    ranking: {
      subject: {
        'pt-BR': 'Horas por projeto nesta semana',
        en: 'Hours per project this week',
        es: 'Horas por proyecto esta semana',
      },
      unit: 'hours',
      bars: [
        {
          label: 'Rota',
          value: 64,
        },
        {
          label: 'Foco',
          value: 48,
        },
        {
          label: 'Portal',
          value: 35,
        },
        {
          label: {
            'pt-BR': 'Interno',
            en: 'Internal',
            es: 'Interno',
          },
          value: 12,
        },
      ],
    },
  },
  records: {
    label: {
      'pt-BR': 'Projetos',
      en: 'Projects',
      es: 'Proyectos',
    },
    title: {
      'pt-BR': 'Projetos',
      en: 'Projects',
      es: 'Proyectos',
    },
    hint: {
      'pt-BR': 'Veja prazo, responsável e andamento de cada projeto.',
      en: 'See the deadline, owner and progress of each project.',
      es: 'Mira plazo, responsable y avance de cada proyecto.',
    },
    singular: {
      'pt-BR': 'Projeto',
      en: 'Project',
      es: 'Proyecto',
    },
    searchLabel: {
      'pt-BR': 'Buscar por projeto ou cliente',
      en: 'Search by project or customer',
      es: 'Buscar por proyecto o cliente',
    },
    fields: [
      {
        key: 'owner',
        label: {
          'pt-BR': 'Responsável',
          en: 'Owner',
          es: 'Responsable',
        },
      },
      {
        key: 'due',
        label: {
          'pt-BR': 'Prazo',
          en: 'Deadline',
          es: 'Plazo',
        },
        unit: 'date',
      },
      {
        key: 'progress',
        label: {
          'pt-BR': 'Concluído',
          en: 'Done',
          es: 'Completado',
        },
        unit: 'percent',
      },
    ],
    statuses: [
      {
        id: 'ok',
        label: {
          'pt-BR': 'No prazo',
          en: 'On time',
          es: 'A tiempo',
        },
        plural: {
          'pt-BR': 'No prazo',
          en: 'On time',
          es: 'A tiempo',
        },
        tone: 'good',
      },
      {
        id: 'risk',
        label: {
          'pt-BR': 'Em risco',
          en: 'At risk',
          es: 'En riesgo',
        },
        plural: {
          'pt-BR': 'Em risco',
          en: 'At risk',
          es: 'En riesgo',
        },
        tone: 'waiting',
      },
      {
        id: 'late',
        label: {
          'pt-BR': 'Atrasado',
          en: 'Late',
          es: 'Atrasado',
        },
        plural: {
          'pt-BR': 'Atrasados',
          en: 'Late',
          es: 'Atrasados',
        },
        tone: 'bad',
      },
    ],
    rows: [
      {
        id: 'r1',
        name: 'Rota',
        detail: 'Transportes Alvo',
        status: 'ok',
        values: {
          owner: 'Lia Moura',
          due: '2027-01-29',
          progress: 72,
        },
      },
      {
        id: 'r2',
        name: 'Foco',
        detail: 'Instituto Clareza',
        status: 'risk',
        values: {
          owner: 'Ivo Sales',
          due: '2027-01-15',
          progress: 48,
        },
      },
      {
        id: 'r3',
        name: 'Portal',
        detail: 'Rede Horizonte',
        status: 'late',
        values: {
          owner: 'Nara Pinho',
          due: '2026-12-18',
          progress: 90,
        },
      },
      {
        id: 'r4',
        name: {
          'pt-BR': 'Interno',
          en: 'Internal',
          es: 'Interno',
        },
        detail: {
          'pt-BR': 'Nossa equipe',
          en: 'Our team',
          es: 'Nuestro equipo',
        },
        status: 'ok',
        values: {
          owner: 'Davi Reis',
          due: '2027-02-26',
          progress: 35,
        },
      },
    ],
  },
  board: {
    label: {
      'pt-BR': 'Tarefas',
      en: 'Tasks',
      es: 'Tareas',
    },
    headline: {
      'pt-BR': '{n} tarefas abertas, {total} estimadas',
      en: '{n} open tasks, {total} estimated',
      es: '{n} tareas abiertas, {total} estimadas',
    },
    unit: 'hours',
    stages: [
      {
        id: 'todo',
        label: {
          'pt-BR': 'A fazer',
          en: 'To do',
          es: 'Por hacer',
        },
      },
      {
        id: 'doing',
        label: {
          'pt-BR': 'Em andamento',
          en: 'In progress',
          es: 'En curso',
        },
      },
      {
        id: 'review',
        label: {
          'pt-BR': 'Em revisão',
          en: 'In review',
          es: 'En revisión',
        },
      },
      {
        id: 'done',
        label: {
          'pt-BR': 'Concluída',
          en: 'Done',
          es: 'Terminada',
        },
      },
    ],
    cards: [
      {
        id: 'c1',
        title: {
          'pt-BR': 'Mapear telas',
          en: 'Map screens',
          es: 'Mapear pantallas',
        },
        detail: 'Rota, Lia',
        stage: 'todo',
        value: 6,
      },
      {
        id: 'c2',
        title: {
          'pt-BR': 'Escrever convite',
          en: 'Write the invitation',
          es: 'Escribir la invitación',
        },
        detail: 'Foco, Ivo',
        stage: 'todo',
        value: 2,
      },
      {
        id: 'c3',
        title: {
          'pt-BR': 'Criar protótipo',
          en: 'Create the prototype',
          es: 'Crear el prototipo',
        },
        detail: 'Rota, Nara',
        stage: 'doing',
        value: 12,
      },
      {
        id: 'c4',
        title: {
          'pt-BR': 'Entrevistar usuários',
          en: 'Interview users',
          es: 'Entrevistar usuarios',
        },
        detail: 'Foco, Ivo',
        stage: 'doing',
        value: 8,
      },
      {
        id: 'c5',
        title: {
          'pt-BR': 'Revisar textos',
          en: 'Review the copy',
          es: 'Revisar textos',
        },
        detail: 'Portal, Davi',
        stage: 'review',
        value: 3,
      },
      {
        id: 'c6',
        title: {
          'pt-BR': 'Configurar domínio',
          en: 'Set up the domain',
          es: 'Configurar el dominio',
        },
        detail: 'Portal, Davi',
        stage: 'done',
        value: 1,
      },
    ],
  },
  plan: {
    label: {
      'pt-BR': 'Semana',
      en: 'Week',
      es: 'Semana',
    },
    previousHours: 46,
    people: [
      {
        id: 'lia',
        name: 'Lia Moura',
      },
      {
        id: 'davi',
        name: 'Davi Reis',
      },
      {
        id: 'nara',
        name: 'Nara Pinho',
      },
      {
        id: 'ivo',
        name: 'Ivo Sales',
      },
    ],
    tasks: [
      {
        id: 't1',
        title: {
          'pt-BR': 'Pesquisa',
          en: 'Research',
          es: 'Investigación',
        },
        group: {
          'pt-BR': 'Projeto Rota',
          en: 'Rota project',
          es: 'Proyecto Rota',
        },
        start: 0,
        hours: 4,
        after: null,
        team: ['lia'],
        confirmed: true,
      },
      {
        id: 't2',
        title: {
          'pt-BR': 'Protótipo',
          en: 'Prototype',
          es: 'Prototipo',
        },
        group: {
          'pt-BR': 'Projeto Rota',
          en: 'Rota project',
          es: 'Proyecto Rota',
        },
        start: 5,
        hours: 9,
        after: 't1',
        team: ['davi', 'ivo'],
        confirmed: true,
      },
      {
        id: 't3',
        title: {
          'pt-BR': 'Teste com usuários',
          en: 'User testing',
          es: 'Prueba con usuarios',
        },
        group: {
          'pt-BR': 'Projeto Rota',
          en: 'Rota project',
          es: 'Proyecto Rota',
        },
        start: 16,
        hours: 10,
        after: 't2',
        team: ['davi', 'nara', 'ivo'],
        confirmed: false,
      },
      {
        id: 't4',
        title: {
          'pt-BR': 'Roteiro',
          en: 'Script',
          es: 'Guion',
        },
        group: {
          'pt-BR': 'Projeto Foco',
          en: 'Foco project',
          es: 'Proyecto Foco',
        },
        start: 3,
        hours: 5,
        after: null,
        team: ['nara'],
        confirmed: true,
      },
      {
        id: 't5',
        title: {
          'pt-BR': 'Entrevistas',
          en: 'Interviews',
          es: 'Entrevistas',
        },
        group: {
          'pt-BR': 'Projeto Foco',
          en: 'Foco project',
          es: 'Proyecto Foco',
        },
        start: 20,
        hours: 12,
        after: 't4',
        team: ['nara', 'lia'],
        confirmed: true,
      },
      {
        id: 't6',
        title: {
          'pt-BR': 'Apresentação',
          en: 'Presentation',
          es: 'Presentación',
        },
        group: {
          'pt-BR': 'Projeto Foco',
          en: 'Foco project',
          es: 'Proyecto Foco',
        },
        start: 34,
        hours: 4,
        after: 't5',
        team: ['lia'],
        confirmed: false,
      },
      {
        id: 't7',
        title: {
          'pt-BR': 'Revisão de textos',
          en: 'Copy review',
          es: 'Revisión de textos',
        },
        group: {
          'pt-BR': 'Projeto Portal',
          en: 'Portal project',
          es: 'Proyecto Portal',
        },
        start: 30,
        hours: 8,
        after: null,
        team: ['ivo'],
        confirmed: true,
      },
    ],
  },
} satisfies Localized<System>
