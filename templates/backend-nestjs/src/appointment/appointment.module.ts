import { Module } from '@nestjs/common'
import { SystemClock } from '../shared/infrastructure/system-clock.js'
import type { AppointmentRepository } from './domain/repository/appointment.repository.js'
import { ListAppointments } from './domain/use-case/list-appointments.js'
import { ScheduleAppointment } from './domain/use-case/schedule-appointment.js'
import { AppointmentController } from './infrastructure/http/appointment.controller.js'
import { AppointmentRepositoryMemory } from './infrastructure/repository/appointment.repository.memory.js'

const APPOINTMENT_REPOSITORY = Symbol('AppointmentRepository')

/** The only place that knows which implementation backs each port. */
@Module({
  controllers: [AppointmentController],
  providers: [
    { provide: APPOINTMENT_REPOSITORY, useClass: AppointmentRepositoryMemory },
    {
      provide: ListAppointments,
      useFactory: (appointments: AppointmentRepository) => new ListAppointments(appointments),
      inject: [APPOINTMENT_REPOSITORY],
    },
    {
      provide: ScheduleAppointment,
      useFactory: (appointments: AppointmentRepository) =>
        new ScheduleAppointment(appointments, new SystemClock()),
      inject: [APPOINTMENT_REPOSITORY],
    },
  ],
})
export class AppointmentModule {}
