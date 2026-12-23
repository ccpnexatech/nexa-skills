import 'reflect-metadata'
import type { INestApplication } from '@nestjs/common'
import request from 'supertest'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createApp } from '../src/create-app.js'

const url = '/api/v1/appointments'

describe('Appointments API', () => {
  let app: INestApplication

  beforeEach(async () => {
    app = await createApp(false)
    await app.init()
  })

  afterEach(() => app.close())

  const post = (body: object) => request(app.getHttpServer()).post(url).send(body)

  it('creates and lists an appointment', async () => {
    const created = await post({ customerName: ' Ana ', startsAt: '2999-01-10T09:00:00-03:00' })

    expect(created.status).toBe(201)
    expect(created.body.data).toMatchObject({
      customerName: 'Ana',
      startsAt: '2999-01-10T12:00:00.000Z',
    })
    const listed = await request(app.getHttpServer()).get(url)
    expect(listed.body.data).toEqual([created.body.data])
  })

  it('reports invalid fields', async () => {
    const response = await post({ startsAt: 'tomorrow' })

    expect(response.status).toBe(422)
    expect(response.body.error.code).toBe('VALIDATION_FAILED')
    expect(Object.keys(response.body.error.fields)).toEqual(['customerName', 'startsAt'])
  })

  it('reports broken business rules', async () => {
    const slot = { customerName: 'Ana', startsAt: '2999-01-10T12:00:00Z' }
    await post(slot)

    const taken = await post(slot)
    const past = await post({ ...slot, startsAt: '2000-01-10T12:00:00Z' })

    expect([taken.status, taken.body.error.code]).toEqual([409, 'SLOT_ALREADY_TAKEN'])
    expect([past.status, past.body.error.code]).toEqual([422, 'APPOINTMENT_IN_THE_PAST'])
  })
})
