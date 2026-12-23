import type { Localized, System } from '../types'

/** Sample data. Replace it with your API. */
export default {
  name: {
    'pt-BR': 'Financeiro',
    en: 'Finance',
    es: 'Finanzas',
  },
  description: {
    'pt-BR': 'Acompanhe contas, cobranças e resultados.',
    en: 'Follow bills, charges and results.',
    es: 'Sigue cuentas, cobros y resultados.',
  },
  theme: 'slate',
  dashboard: {
    attention: {
      headline: {
        many: {
          'pt-BR': '{n} contas vencem hoje',
          en: '{n} bills are due today',
          es: '{n} cuentas vencen hoy',
        },
        one: {
          'pt-BR': '1 conta vence hoje',
          en: '1 bill is due today',
          es: '1 cuenta vence hoy',
        },
        none: {
          'pt-BR': 'Contas de hoje em dia',
          en: "Today's bills are paid",
          es: 'Cuentas de hoy al día',
        },
      },
      done: {
        'pt-BR': 'Nenhum vencimento em aberto hoje.',
        en: 'Nothing else is due today.',
        es: 'Nada más vence hoy.',
      },
      action: {
        'pt-BR': 'Marcar como paga',
        en: 'Mark as paid',
        es: 'Marcar como pagada',
      },
      solved: {
        'pt-BR': 'paga',
        en: 'paid',
        es: 'pagada',
      },
      items: [
        {
          id: 'a1',
          title: {
            'pt-BR': 'Aluguel do escritório',
            en: 'Office rent',
            es: 'Alquiler de la oficina',
          },
          detail: {
            'pt-BR': 'R$ 4.800,00, Imobiliária Centro',
            en: 'R$4,800.00, Centro Real Estate',
            es: 'R$ 4.800,00, Inmobiliaria Centro',
          },
        },
        {
          id: 'a2',
          title: {
            'pt-BR': 'Energia',
            en: 'Electricity',
            es: 'Electricidad',
          },
          detail: {
            'pt-BR': 'R$ 912,40, vence às 18h',
            en: 'R$912.40, due at 6 pm',
            es: 'R$ 912,40, vence a las 18h',
          },
        },
      ],
    },
    kpis: [
      {
        label: {
          'pt-BR': 'Receita de dezembro',
          en: 'December revenue',
          es: 'Ingresos de diciembre',
        },
        unit: 'money',
        current: 7420000,
        previous: 6950000,
        goal: 7200000,
      },
      {
        label: {
          'pt-BR': 'Despesas de dezembro',
          en: 'December expenses',
          es: 'Gastos de diciembre',
        },
        unit: 'money',
        current: 4830000,
        previous: 4510000,
        goal: 4700000,
        lowerIsBetter: true,
      },
      {
        label: {
          'pt-BR': 'Cobranças em atraso',
          en: 'Late charges',
          es: 'Cobros atrasados',
        },
        unit: 'percent',
        current: 4,
        previous: 6,
        goal: 5,
        lowerIsBetter: true,
      },
    ],
    trend: {
      subject: {
        'pt-BR': 'Receita por mês, comparada com o ano anterior',
        en: 'Revenue per month, compared with last year',
        es: 'Ingresos por mes, comparados con el año anterior',
      },
      noun: {
        'pt-BR': 'da receita do semestre',
        en: 'of the revenue of these six months',
        es: 'de los ingresos del semestre',
      },
      unit: 'money',
      periods: {
        current: '2026',
        previous: '2025',
      },
      points: [
        {
          label: {
            'pt-BR': 'Julho',
            en: 'July',
            es: 'Julio',
          },
          current: 6240000,
          previous: 5510000,
        },
        {
          label: {
            'pt-BR': 'Agosto',
            en: 'August',
            es: 'Agosto',
          },
          current: 5890000,
          previous: 5680000,
        },
        {
          label: {
            'pt-BR': 'Setembro',
            en: 'September',
            es: 'Septiembre',
          },
          current: 6610000,
          previous: 5940000,
        },
        {
          label: {
            'pt-BR': 'Outubro',
            en: 'October',
            es: 'Octubre',
          },
          current: 7180000,
          previous: 6120000,
        },
        {
          label: {
            'pt-BR': 'Novembro',
            en: 'November',
            es: 'Noviembre',
          },
          current: 6950000,
          previous: 6490000,
        },
        {
          label: {
            'pt-BR': 'Dezembro',
            en: 'December',
            es: 'Diciembre',
          },
          current: 7420000,
          previous: 6630000,
        },
      ],
    },
    ranking: {
      subject: {
        'pt-BR': 'Despesas de dezembro por categoria',
        en: 'December expenses per category',
        es: 'Gastos de diciembre por categoría',
      },
      unit: 'money',
      bars: [
        {
          label: {
            'pt-BR': 'Equipe',
            en: 'Team',
            es: 'Equipo',
          },
          value: 2740000,
        },
        {
          label: {
            'pt-BR': 'Estrutura',
            en: 'Facilities',
            es: 'Infraestructura',
          },
          value: 980000,
        },
        {
          label: {
            'pt-BR': 'Impostos',
            en: 'Taxes',
            es: 'Impuestos',
          },
          value: 730000,
        },
        {
          label: 'Marketing',
          value: 380000,
        },
      ],
    },
  },
  records: {
    label: {
      'pt-BR': 'Cobranças',
      en: 'Charges',
      es: 'Cobros',
    },
    title: {
      'pt-BR': 'Cobranças',
      en: 'Charges',
      es: 'Cobros',
    },
    hint: {
      'pt-BR': 'Veja o que foi recebido, o que vence e o que atrasou.',
      en: 'See what was received, what is due and what is late.',
      es: 'Mira lo recibido, lo que vence y lo atrasado.',
    },
    singular: {
      'pt-BR': 'Cliente',
      en: 'Customer',
      es: 'Cliente',
    },
    searchLabel: {
      'pt-BR': 'Buscar por cliente ou descrição',
      en: 'Search by customer or description',
      es: 'Buscar por cliente o descripción',
    },
    fields: [
      {
        key: 'due',
        label: {
          'pt-BR': 'Vencimento',
          en: 'Due date',
          es: 'Vencimiento',
        },
        unit: 'date',
      },
      {
        key: 'method',
        label: {
          'pt-BR': 'Forma',
          en: 'Method',
          es: 'Forma',
        },
      },
      {
        key: 'amount',
        label: {
          'pt-BR': 'Valor',
          en: 'Amount',
          es: 'Importe',
        },
        unit: 'money',
      },
    ],
    statuses: [
      {
        id: 'paid',
        label: {
          'pt-BR': 'Recebida',
          en: 'Received',
          es: 'Recibido',
        },
        plural: {
          'pt-BR': 'Recebidas',
          en: 'Received',
          es: 'Recibidos',
        },
        tone: 'good',
      },
      {
        id: 'open',
        label: {
          'pt-BR': 'A vencer',
          en: 'Upcoming',
          es: 'Por vencer',
        },
        plural: {
          'pt-BR': 'A vencer',
          en: 'Upcoming',
          es: 'Por vencer',
        },
        tone: 'waiting',
      },
      {
        id: 'late',
        label: {
          'pt-BR': 'Em atraso',
          en: 'Late',
          es: 'Atrasado',
        },
        plural: {
          'pt-BR': 'Em atraso',
          en: 'Late',
          es: 'Atrasado',
        },
        tone: 'bad',
      },
    ],
    rows: [
      {
        id: 'r1',
        name: 'Grupo Vértice',
        detail: {
          'pt-BR': 'Mensalidade de dezembro',
          en: 'December fee',
          es: 'Cuota de diciembre',
        },
        status: 'paid',
        values: {
          due: '2026-12-10',
          method: 'Pix',
          amount: 520000,
        },
      },
      {
        id: 'r2',
        name: 'Studio Marés',
        detail: {
          'pt-BR': 'Projeto, parcela 2 de 3',
          en: 'Project, payment 2 of 3',
          es: 'Proyecto, cuota 2 de 3',
        },
        status: 'open',
        values: {
          due: '2026-12-28',
          method: {
            'pt-BR': 'Boleto',
            en: 'Bank slip',
            es: 'Boleto',
          },
          amount: 375000,
        },
      },
      {
        id: 'r3',
        name: 'Hotel Dunas',
        detail: {
          'pt-BR': 'Mensalidade de dezembro',
          en: 'December fee',
          es: 'Cuota de diciembre',
        },
        status: 'late',
        values: {
          due: '2026-12-15',
          method: {
            'pt-BR': 'Boleto',
            en: 'Bank slip',
            es: 'Boleto',
          },
          amount: 410000,
        },
      },
      {
        id: 'r4',
        name: 'Mercado Ipê',
        detail: {
          'pt-BR': 'Mensalidade de dezembro',
          en: 'December fee',
          es: 'Cuota de diciembre',
        },
        status: 'paid',
        values: {
          due: '2026-12-12',
          method: 'Pix',
          amount: 298000,
        },
      },
      {
        id: 'r5',
        name: 'Livraria Farol',
        detail: {
          'pt-BR': 'Consultoria',
          en: 'Consulting',
          es: 'Consultoría',
        },
        status: 'open',
        values: {
          due: '2026-12-30',
          method: {
            'pt-BR': 'Cartão',
            en: 'Card',
            es: 'Tarjeta',
          },
          amount: 164000,
        },
      },
      {
        id: 'r6',
        name: 'Clínica Sol',
        detail: {
          'pt-BR': 'Mensalidade de dezembro',
          en: 'December fee',
          es: 'Cuota de diciembre',
        },
        status: 'paid',
        values: {
          due: '2026-12-08',
          method: 'Pix',
          amount: 330000,
        },
      },
    ],
  },
} satisfies Localized<System>
