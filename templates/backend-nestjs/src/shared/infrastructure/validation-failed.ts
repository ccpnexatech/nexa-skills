/** The body does not have the expected shape. "fields" helps whoever integrates with the API. */
export class ValidationFailed extends Error {
  constructor(readonly fields: Record<string, string[] | undefined>) {
    super('The request is invalid.')
  }
}
