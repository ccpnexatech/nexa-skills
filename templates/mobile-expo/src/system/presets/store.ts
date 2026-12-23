import type { Localized, System } from '../types'

/** Sample data. Replace it with your API. */
export default {
  name: {
    'pt-BR': 'Loja',
    en: 'Store',
    es: 'Tienda',
  },
  description: {
    'pt-BR': 'Controle produtos, estoque e pedidos.',
    en: 'Control products, stock and orders.',
    es: 'Controla productos, inventario y pedidos.',
  },
  theme: 'violet',
  dashboard: {
    attention: {
      headline: {
        many: {
          'pt-BR': '{n} produtos precisam de reposição',
          en: '{n} products need restocking',
          es: '{n} productos necesitan reposición',
        },
        one: {
          'pt-BR': '1 produto precisa de reposição',
          en: '1 product needs restocking',
          es: '1 producto necesita reposición',
        },
        none: {
          'pt-BR': 'Estoque em ordem',
          en: 'Stock in order',
          es: 'Inventario en orden',
        },
      },
      done: {
        'pt-BR': 'Nenhum produto abaixo do mínimo.',
        en: 'No product is below the minimum.',
        es: 'Ningún producto por debajo del mínimo.',
      },
      action: {
        'pt-BR': 'Marcar como pedido',
        en: 'Mark as ordered',
        es: 'Marcar como pedido',
      },
      solved: {
        'pt-BR': 'pedido ao fornecedor',
        en: 'ordered from the supplier',
        es: 'pedido al proveedor',
      },
      items: [
        {
          id: 'a1',
          title: {
            'pt-BR': 'Caneca esmaltada',
            en: 'Enamel mug',
            es: 'Taza esmaltada',
          },
          detail: {
            'pt-BR': 'Restam 3 unidades, o mínimo é 10',
            en: '3 left, the minimum is 10',
            es: 'Quedan 3 unidades, el mínimo es 10',
          },
        },
        {
          id: 'a2',
          title: {
            'pt-BR': 'Caderno pautado',
            en: 'Lined notebook',
            es: 'Cuaderno rayado',
          },
          detail: {
            'pt-BR': 'Restam 6 unidades, o mínimo é 20',
            en: '6 left, the minimum is 20',
            es: 'Quedan 6 unidades, el mínimo es 20',
          },
        },
        {
          id: 'a3',
          title: {
            'pt-BR': 'Vela de lavanda',
            en: 'Lavender candle',
            es: 'Vela de lavanda',
          },
          detail: {
            'pt-BR': 'Acabou hoje, o mínimo é 8',
            en: 'Ran out today, the minimum is 8',
            es: 'Se agotó hoy, el mínimo es 8',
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
        current: 2560000,
        previous: 2390000,
        goal: 2400000,
      },
      {
        label: {
          'pt-BR': 'Pedidos enviados no prazo',
          en: 'Orders sent on time',
          es: 'Pedidos enviados a tiempo',
        },
        unit: 'percent',
        current: 96,
        previous: 93,
        goal: 95,
      },
      {
        label: {
          'pt-BR': 'Trocas e devoluções',
          en: 'Exchanges and returns',
          es: 'Cambios y devoluciones',
        },
        unit: 'count',
        current: 7,
        previous: 5,
        goal: 5,
        lowerIsBetter: true,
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
          current: 410000,
          previous: 390000,
        },
        {
          label: {
            'pt-BR': 'Terça',
            en: 'Tuesday',
            es: 'Martes',
          },
          current: 380000,
          previous: 400000,
        },
        {
          label: {
            'pt-BR': 'Quarta',
            en: 'Wednesday',
            es: 'Miércoles',
          },
          current: 460000,
          previous: 420000,
        },
        {
          label: {
            'pt-BR': 'Quinta',
            en: 'Thursday',
            es: 'Jueves',
          },
          current: 520000,
          previous: 500000,
        },
        {
          label: {
            'pt-BR': 'Sexta',
            en: 'Friday',
            es: 'Viernes',
          },
          current: 790000,
          previous: 680000,
        },
      ],
    },
    ranking: {
      subject: {
        'pt-BR': 'Unidades vendidas por categoria nesta semana',
        en: 'Units sold per category this week',
        es: 'Unidades vendidas por categoría esta semana',
      },
      unit: 'count',
      bars: [
        {
          label: {
            'pt-BR': 'Papelaria',
            en: 'Stationery',
            es: 'Papelería',
          },
          value: 142,
        },
        {
          label: {
            'pt-BR': 'Casa',
            en: 'Home',
            es: 'Hogar',
          },
          value: 118,
        },
        {
          label: {
            'pt-BR': 'Presentes',
            en: 'Gifts',
            es: 'Regalos',
          },
          value: 97,
        },
        {
          label: {
            'pt-BR': 'Aromas',
            en: 'Scents',
            es: 'Aromas',
          },
          value: 54,
        },
      ],
    },
  },
  records: {
    label: {
      'pt-BR': 'Produtos',
      en: 'Products',
      es: 'Productos',
    },
    title: {
      'pt-BR': 'Produtos',
      en: 'Products',
      es: 'Productos',
    },
    hint: {
      'pt-BR': 'Veja preço, estoque e o que precisa de reposição.',
      en: 'See price, stock and what needs restocking.',
      es: 'Mira precio, inventario y lo que necesita reposición.',
    },
    singular: {
      'pt-BR': 'Produto',
      en: 'Product',
      es: 'Producto',
    },
    searchLabel: {
      'pt-BR': 'Buscar por produto ou categoria',
      en: 'Search by product or category',
      es: 'Buscar por producto o categoría',
    },
    fields: [
      {
        key: 'code',
        label: {
          'pt-BR': 'Código',
          en: 'Code',
          es: 'Código',
        },
      },
      {
        key: 'stock',
        label: {
          'pt-BR': 'Em estoque',
          en: 'In stock',
          es: 'En inventario',
        },
        unit: 'count',
      },
      {
        key: 'price',
        label: {
          'pt-BR': 'Preço',
          en: 'Price',
          es: 'Precio',
        },
        unit: 'money',
      },
    ],
    statuses: [
      {
        id: 'ok',
        label: {
          'pt-BR': 'Disponível',
          en: 'Available',
          es: 'Disponible',
        },
        plural: {
          'pt-BR': 'Disponíveis',
          en: 'Available',
          es: 'Disponibles',
        },
        tone: 'good',
      },
      {
        id: 'low',
        label: {
          'pt-BR': 'Estoque baixo',
          en: 'Low stock',
          es: 'Poco inventario',
        },
        plural: {
          'pt-BR': 'Estoque baixo',
          en: 'Low stock',
          es: 'Poco inventario',
        },
        tone: 'waiting',
      },
      {
        id: 'out',
        label: {
          'pt-BR': 'Esgotado',
          en: 'Sold out',
          es: 'Agotado',
        },
        plural: {
          'pt-BR': 'Esgotados',
          en: 'Sold out',
          es: 'Agotados',
        },
        tone: 'bad',
      },
    ],
    rows: [
      {
        id: 'r1',
        name: {
          'pt-BR': 'Caneca esmaltada',
          en: 'Enamel mug',
          es: 'Taza esmaltada',
        },
        detail: {
          'pt-BR': 'Casa',
          en: 'Home',
          es: 'Hogar',
        },
        status: 'low',
        values: {
          code: 'CS-014',
          stock: 3,
          price: 4990,
        },
      },
      {
        id: 'r2',
        name: {
          'pt-BR': 'Caderno pautado',
          en: 'Lined notebook',
          es: 'Cuaderno rayado',
        },
        detail: {
          'pt-BR': 'Papelaria',
          en: 'Stationery',
          es: 'Papelería',
        },
        status: 'low',
        values: {
          code: 'PP-102',
          stock: 6,
          price: 3250,
        },
      },
      {
        id: 'r3',
        name: {
          'pt-BR': 'Vela de lavanda',
          en: 'Lavender candle',
          es: 'Vela de lavanda',
        },
        detail: {
          'pt-BR': 'Aromas',
          en: 'Scents',
          es: 'Aromas',
        },
        status: 'out',
        values: {
          code: 'AR-007',
          stock: 0,
          price: 5800,
        },
      },
      {
        id: 'r4',
        name: {
          'pt-BR': 'Agenda 2027',
          en: '2027 planner',
          es: 'Agenda 2027',
        },
        detail: {
          'pt-BR': 'Papelaria',
          en: 'Stationery',
          es: 'Papelería',
        },
        status: 'ok',
        values: {
          code: 'PP-131',
          stock: 84,
          price: 7490,
        },
      },
      {
        id: 'r5',
        name: {
          'pt-BR': 'Manta de algodão',
          en: 'Cotton blanket',
          es: 'Manta de algodón',
        },
        detail: {
          'pt-BR': 'Casa',
          en: 'Home',
          es: 'Hogar',
        },
        status: 'ok',
        values: {
          code: 'CS-052',
          stock: 27,
          price: 18900,
        },
      },
      {
        id: 'r6',
        name: {
          'pt-BR': 'Kit de cartões',
          en: 'Card set',
          es: 'Juego de tarjetas',
        },
        detail: {
          'pt-BR': 'Presentes',
          en: 'Gifts',
          es: 'Regalos',
        },
        status: 'ok',
        values: {
          code: 'PR-020',
          stock: 61,
          price: 2490,
        },
      },
    ],
  },
  board: {
    label: {
      'pt-BR': 'Pedidos',
      en: 'Orders',
      es: 'Pedidos',
    },
    headline: {
      'pt-BR': '{n} pedidos em andamento',
      en: '{n} orders in progress',
      es: '{n} pedidos en curso',
    },
    unit: 'money',
    stages: [
      {
        id: 'paid',
        label: {
          'pt-BR': 'Pago',
          en: 'Paid',
          es: 'Pagado',
        },
      },
      {
        id: 'packing',
        label: {
          'pt-BR': 'Em separação',
          en: 'Packing',
          es: 'En preparación',
        },
      },
      {
        id: 'sent',
        label: {
          'pt-BR': 'Enviado',
          en: 'Sent',
          es: 'Enviado',
        },
      },
      {
        id: 'delivered',
        label: {
          'pt-BR': 'Entregue',
          en: 'Delivered',
          es: 'Entregado',
        },
      },
    ],
    cards: [
      {
        id: 'c1',
        title: {
          'pt-BR': 'Pedido 1048',
          en: 'Order 1048',
          es: 'Pedido 1048',
        },
        detail: {
          'pt-BR': 'Lívia Campos, 3 itens',
          en: 'Lívia Campos, 3 items',
          es: 'Lívia Campos, 3 artículos',
        },
        stage: 'paid',
        value: 15680,
      },
      {
        id: 'c2',
        title: {
          'pt-BR': 'Pedido 1047',
          en: 'Order 1047',
          es: 'Pedido 1047',
        },
        detail: {
          'pt-BR': 'Caio Nunes, 1 item',
          en: 'Caio Nunes, 1 item',
          es: 'Caio Nunes, 1 artículo',
        },
        stage: 'paid',
        value: 18900,
      },
      {
        id: 'c3',
        title: {
          'pt-BR': 'Pedido 1045',
          en: 'Order 1045',
          es: 'Pedido 1045',
        },
        detail: {
          'pt-BR': 'Rita Falcão, 5 itens',
          en: 'Rita Falcão, 5 items',
          es: 'Rita Falcão, 5 artículos',
        },
        stage: 'packing',
        value: 31240,
      },
      {
        id: 'c4',
        title: {
          'pt-BR': 'Pedido 1042',
          en: 'Order 1042',
          es: 'Pedido 1042',
        },
        detail: {
          'pt-BR': 'Jonas Melo, 2 itens',
          en: 'Jonas Melo, 2 items',
          es: 'Jonas Melo, 2 artículos',
        },
        stage: 'sent',
        value: 9980,
      },
      {
        id: 'c5',
        title: {
          'pt-BR': 'Pedido 1039',
          en: 'Order 1039',
          es: 'Pedido 1039',
        },
        detail: {
          'pt-BR': 'Bia Rocha, 4 itens',
          en: 'Bia Rocha, 4 items',
          es: 'Bia Rocha, 4 artículos',
        },
        stage: 'sent',
        value: 24160,
      },
      {
        id: 'c6',
        title: {
          'pt-BR': 'Pedido 1036',
          en: 'Order 1036',
          es: 'Pedido 1036',
        },
        detail: {
          'pt-BR': 'Téo Lima, 2 itens',
          en: 'Téo Lima, 2 items',
          es: 'Téo Lima, 2 artículos',
        },
        stage: 'delivered',
        value: 10740,
      },
    ],
  },
} satisfies Localized<System>
