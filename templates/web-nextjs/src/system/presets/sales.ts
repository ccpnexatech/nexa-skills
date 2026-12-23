import type { Localized, System } from '../types'

/** Sample data. Replace it with your API. */
export default {
  name: {
    'pt-BR': 'Vendas',
    en: 'Sales',
    es: 'Ventas',
  },
  description: {
    'pt-BR': 'Acompanhe clientes, negociações e metas da equipe comercial.',
    en: 'Follow customers, deals and the goals of the sales team.',
    es: 'Sigue clientes, negociaciones y metas del equipo comercial.',
  },
  theme: 'blue',
  dashboard: {
    attention: {
      headline: {
        many: {
          'pt-BR': '{n} clientes esperam retorno hoje',
          en: '{n} customers are waiting for a reply today',
          es: '{n} clientes esperan respuesta hoy',
        },
        one: {
          'pt-BR': '1 cliente espera retorno hoje',
          en: '1 customer is waiting for a reply today',
          es: '1 cliente espera respuesta hoy',
        },
        none: {
          'pt-BR': 'Todos os clientes foram respondidos',
          en: 'Every customer has a reply',
          es: 'Todos los clientes tienen respuesta',
        },
      },
      done: {
        'pt-BR': 'Nenhum retorno pendente. Bom trabalho.',
        en: 'No replies left. Good work.',
        es: 'Ninguna respuesta pendiente. Buen trabajo.',
      },
      action: {
        'pt-BR': 'Marcar como respondido',
        en: 'Mark as answered',
        es: 'Marcar como respondido',
      },
      solved: {
        'pt-BR': 'respondido',
        en: 'answered',
        es: 'respondido',
      },
      items: [
        {
          id: 'a1',
          title: 'Padaria Aurora',
          detail: {
            'pt-BR': 'Pediu proposta para 3 lojas, ontem às 16h',
            en: 'Asked for a proposal for 3 stores, yesterday at 4 pm',
            es: 'Pidió propuesta para 3 tiendas, ayer a las 16h',
          },
        },
        {
          id: 'a2',
          title: 'Studio Marés',
          detail: {
            'pt-BR': 'Quer mudar a data da reunião, hoje às 9h',
            en: 'Wants to move the meeting, today at 9 am',
            es: 'Quiere cambiar la fecha de la reunión, hoy a las 9h',
          },
        },
        {
          id: 'a3',
          title: 'Grupo Vértice',
          detail: {
            'pt-BR': 'Perguntou sobre a forma de pagamento, hoje às 10h',
            en: 'Asked about payment options, today at 10 am',
            es: 'Preguntó por la forma de pago, hoy a las 10h',
          },
        },
      ],
    },
    kpis: [
      {
        label: {
          'pt-BR': 'Vendas da semana',
          en: 'Sales this week',
          es: 'Ventas de la semana',
        },
        unit: 'money',
        current: 5980000,
        previous: 5440000,
        goal: 5500000,
      },
      {
        label: {
          'pt-BR': 'Negócios fechados',
          en: 'Deals closed',
          es: 'Negocios cerrados',
        },
        unit: 'count',
        current: 18,
        previous: 15,
        goal: 16,
      },
      {
        label: {
          'pt-BR': 'Conversão',
          en: 'Conversion',
          es: 'Conversión',
        },
        unit: 'percent',
        current: 24,
        previous: 27,
        goal: 25,
      },
    ],
    trend: {
      subject: {
        'pt-BR': 'Vendas por dia, comparadas com a semana anterior',
        en: 'Sales per day, compared with last week',
        es: 'Ventas por día, comparadas con la semana anterior',
      },
      noun: {
        'pt-BR': 'das vendas',
        en: 'of sales',
        es: 'de las ventas',
      },
      unit: 'money',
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
          current: 820000,
          previous: 790000,
        },
        {
          label: {
            'pt-BR': 'Terça',
            en: 'Tuesday',
            es: 'Martes',
          },
          current: 1140000,
          previous: 1020000,
        },
        {
          label: {
            'pt-BR': 'Quarta',
            en: 'Wednesday',
            es: 'Miércoles',
          },
          current: 980000,
          previous: 1090000,
        },
        {
          label: {
            'pt-BR': 'Quinta',
            en: 'Thursday',
            es: 'Jueves',
          },
          current: 1430000,
          previous: 1180000,
        },
        {
          label: {
            'pt-BR': 'Sexta',
            en: 'Friday',
            es: 'Viernes',
          },
          current: 1610000,
          previous: 1360000,
        },
      ],
    },
    ranking: {
      subject: {
        'pt-BR': 'Vendas por pessoa nesta semana',
        en: 'Sales per person this week',
        es: 'Ventas por persona esta semana',
      },
      unit: 'money',
      bars: [
        {
          label: 'Ana',
          value: 2140000,
        },
        {
          label: 'Bruno',
          value: 1690000,
        },
        {
          label: 'Carla',
          value: 1230000,
        },
        {
          label: 'Diego',
          value: 920000,
        },
      ],
    },
  },
  records: {
    label: {
      'pt-BR': 'Clientes',
      en: 'Customers',
      es: 'Clientes',
    },
    title: {
      'pt-BR': 'Clientes',
      en: 'Customers',
      es: 'Clientes',
    },
    hint: {
      'pt-BR': 'Busque, filtre por situação e abra os detalhes.',
      en: 'Search, filter by status and open the details.',
      es: 'Busca, filtra por estado y abre los detalles.',
    },
    singular: {
      'pt-BR': 'Cliente',
      en: 'Customer',
      es: 'Cliente',
    },
    searchLabel: {
      'pt-BR': 'Buscar por nome ou cidade',
      en: 'Search by name or city',
      es: 'Buscar por nombre o ciudad',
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
        key: 'last',
        label: {
          'pt-BR': 'Último contato',
          en: 'Last contact',
          es: 'Último contacto',
        },
        unit: 'date',
      },
      {
        key: 'total',
        label: {
          'pt-BR': 'Comprou em 2026',
          en: 'Bought in 2026',
          es: 'Compró en 2026',
        },
        unit: 'money',
      },
    ],
    statuses: [
      {
        id: 'active',
        label: {
          'pt-BR': 'Ativo',
          en: 'Active',
          es: 'Activo',
        },
        plural: {
          'pt-BR': 'Ativos',
          en: 'Active',
          es: 'Activos',
        },
        tone: 'good',
      },
      {
        id: 'waiting',
        label: {
          'pt-BR': 'Aguardando',
          en: 'Waiting',
          es: 'En espera',
        },
        plural: {
          'pt-BR': 'Aguardando',
          en: 'Waiting',
          es: 'En espera',
        },
        tone: 'waiting',
      },
      {
        id: 'lost',
        label: {
          'pt-BR': 'Sem compra',
          en: 'No purchase',
          es: 'Sin compras',
        },
        plural: {
          'pt-BR': 'Sem compra',
          en: 'No purchase',
          es: 'Sin compras',
        },
        tone: 'quiet',
      },
    ],
    rows: [
      {
        id: 'r1',
        name: 'Padaria Aurora',
        detail: 'Fortaleza',
        status: 'waiting',
        values: {
          owner: 'Ana',
          last: '2026-12-22',
          total: 1840000,
        },
      },
      {
        id: 'r2',
        name: 'Studio Marés',
        detail: 'Recife',
        status: 'waiting',
        values: {
          owner: 'Bruno',
          last: '2026-12-23',
          total: 965000,
        },
      },
      {
        id: 'r3',
        name: 'Grupo Vértice',
        detail: 'Natal',
        status: 'active',
        values: {
          owner: 'Ana',
          last: '2026-12-23',
          total: 4210000,
        },
      },
      {
        id: 'r4',
        name: 'Livraria Farol',
        detail: 'Salvador',
        status: 'active',
        values: {
          owner: 'Carla',
          last: '2026-12-18',
          total: 732050,
        },
      },
      {
        id: 'r5',
        name: 'Mercado Ipê',
        detail: 'Sobral',
        status: 'active',
        values: {
          owner: 'Diego',
          last: '2026-12-15',
          total: 2688000,
        },
      },
      {
        id: 'r6',
        name: 'Ótica Lume',
        detail: 'Fortaleza',
        status: 'lost',
        values: {
          owner: 'Carla',
          last: '2026-10-02',
          total: 0,
        },
      },
      {
        id: 'r7',
        name: 'Hotel Dunas',
        detail: 'Aracati',
        status: 'active',
        values: {
          owner: 'Bruno',
          last: '2026-12-20',
          total: 3390000,
        },
      },
    ],
  },
  board: {
    label: {
      'pt-BR': 'Negociações',
      en: 'Deals',
      es: 'Negociaciones',
    },
    headline: {
      'pt-BR': '{total} em negociação',
      en: '{total} in open deals',
      es: '{total} en negociación',
    },
    unit: 'money',
    stages: [
      {
        id: 'new',
        label: {
          'pt-BR': 'Novo contato',
          en: 'New contact',
          es: 'Nuevo contacto',
        },
      },
      {
        id: 'proposal',
        label: {
          'pt-BR': 'Proposta enviada',
          en: 'Proposal sent',
          es: 'Propuesta enviada',
        },
      },
      {
        id: 'deal',
        label: {
          'pt-BR': 'Em negociação',
          en: 'Negotiating',
          es: 'En negociación',
        },
      },
      {
        id: 'won',
        label: {
          'pt-BR': 'Fechado',
          en: 'Won',
          es: 'Cerrado',
        },
      },
    ],
    cards: [
      {
        id: 'c1',
        title: 'Padaria Aurora',
        detail: {
          'pt-BR': 'Ana, 3 lojas',
          en: 'Ana, 3 stores',
          es: 'Ana, 3 tiendas',
        },
        stage: 'new',
        value: 1200000,
      },
      {
        id: 'c2',
        title: 'Clínica Sol',
        detail: {
          'pt-BR': 'Diego, contrato anual',
          en: 'Diego, yearly contract',
          es: 'Diego, contrato anual',
        },
        stage: 'new',
        value: 840000,
      },
      {
        id: 'c3',
        title: 'Studio Marés',
        detail: {
          'pt-BR': 'Bruno, renovação',
          en: 'Bruno, renewal',
          es: 'Bruno, renovación',
        },
        stage: 'proposal',
        value: 960000,
      },
      {
        id: 'c4',
        title: 'Hotel Dunas',
        detail: {
          'pt-BR': 'Bruno, 40 quartos',
          en: 'Bruno, 40 rooms',
          es: 'Bruno, 40 habitaciones',
        },
        stage: 'deal',
        value: 2150000,
      },
      {
        id: 'c5',
        title: 'Mercado Ipê',
        detail: {
          'pt-BR': 'Diego, ampliação',
          en: 'Diego, expansion',
          es: 'Diego, ampliación',
        },
        stage: 'deal',
        value: 1420000,
      },
      {
        id: 'c6',
        title: 'Grupo Vértice',
        detail: {
          'pt-BR': 'Ana, contrato anual',
          en: 'Ana, yearly contract',
          es: 'Ana, contrato anual',
        },
        stage: 'won',
        value: 3200000,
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
      'pt-BR': 'Informe o cliente, o dia e a hora.',
      en: 'Enter the customer, the day and the time.',
      es: 'Indica el cliente, el día y la hora.',
    },
  },
} satisfies Localized<System>
