import { Body, Controller, Get, Inject, Post } from '@nestjs/common'
import { ZodBodyPipe } from '../../../shared/infrastructure/zod-body.pipe.js'
import type { Appointment } from '../../domain/entity/appointment.js'
import { ListAppointments } from '../../domain/use-case/list-appointments.js'
import { ScheduleAppointment } from '../../domain/use-case/schedule-appointment.js'
import {
  type ScheduleAppointmentBody,
  scheduleAppointmentBody,
} from './schedule-appointment.body.js'

@Controller('appointments')
export class AppointmentController {
  constructor(
    @Inject(ListAppointments) private readonly listAppointments: ListAppointments,
    @Inject(ScheduleAppointment) private readonly scheduleAppointment: ScheduleAppointment,
  ) {}

  @Get()
  async index() {
    const appointments = await this.listAppointments.execute()
    return { data: appointments.map(present) }
  }

  @Post()
  async store(@Body(new ZodBodyPipe(scheduleAppointmentBody)) body: ScheduleAppointmentBody) {
    return { data: present(await this.scheduleAppointment.execute(body)) }
  }
}

function present({ id, customerName, startsAt }: Appointment) {
  return { id, customerName, startsAt: startsAt.toISOString() }
}
