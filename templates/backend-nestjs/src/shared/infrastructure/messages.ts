/** Generated from design-system/locales. The same sentences the web and the app show. */
export const MESSAGES = {
  'pt-BR': {
    UNKNOWN: 'Algo deu errado. Tente de novo.',
    API_UNAVAILABLE: 'Não conseguimos falar com o servidor. Tente de novo.',
    NOT_FOUND: 'Não encontramos o que você pediu.',
    BAD_REQUEST: 'Não entendemos o pedido.',
    INTERNAL_ERROR: 'Algo deu errado do nosso lado. Tente de novo.',
    VALIDATION_FAILED: 'Confira os campos e tente de novo.',
    APPOINTMENT_IN_THE_PAST: 'Esse horário já passou. Escolha um no futuro.',
    SLOT_ALREADY_TAKEN: 'Esse horário já foi reservado. Escolha outro.',
  },
  en: {
    UNKNOWN: 'Something went wrong. Try again.',
    API_UNAVAILABLE: 'We could not reach the server. Try again.',
    NOT_FOUND: 'We could not find what you asked for.',
    BAD_REQUEST: 'We could not understand the request.',
    INTERNAL_ERROR: 'Something went wrong on our side. Try again.',
    VALIDATION_FAILED: 'Check the fields and try again.',
    APPOINTMENT_IN_THE_PAST: 'That time has passed. Choose one in the future.',
    SLOT_ALREADY_TAKEN: 'That time is already booked. Choose another.',
  },
  es: {
    UNKNOWN: 'Algo salió mal. Inténtalo de nuevo.',
    API_UNAVAILABLE: 'No pudimos conectar con el servidor. Inténtalo de nuevo.',
    NOT_FOUND: 'No encontramos lo que pediste.',
    BAD_REQUEST: 'No entendimos la solicitud.',
    INTERNAL_ERROR: 'Algo salió mal de nuestro lado. Inténtalo de nuevo.',
    VALIDATION_FAILED: 'Revisa los campos e inténtalo de nuevo.',
    APPOINTMENT_IN_THE_PAST: 'Ese horario ya pasó. Elige uno en el futuro.',
    SLOT_ALREADY_TAKEN: 'Ese horario ya está reservado. Elige otro.',
  },
} as const satisfies Record<string, Record<string, string>>
