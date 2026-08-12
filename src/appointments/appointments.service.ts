import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { Appointment, AppointmentStatus } from './entities/appointment.entity';

@Injectable()
export class AppointmentsService {
  private appointments: Appointment[] = [
    {
      id: 'apt-1',
      customerName: 'Carlos Mendoza',
      customerPhone: '+51 912345678',
      vehiclePlate: 'XYZ-789',
      serviceId: 'srv-1',
      appointmentDate: '2026-08-12T15:00:00.000Z',
      status: AppointmentStatus.IN_PROGRESS,
      createdAt: new Date('2026-08-11T18:00:00Z'),
    },
    {
      id: 'apt-2',
      customerName: 'Maria Torres',
      customerPhone: '+51 987123456',
      vehiclePlate: 'DEF-456',
      serviceId: 'srv-2',
      appointmentDate: '2026-08-13T10:30:00.000Z',
      status: AppointmentStatus.PENDING,
      createdAt: new Date('2026-08-12T08:00:00Z'),
    },
  ];

  findAll(status?: AppointmentStatus): Appointment[] {
    if (status) {
      return this.appointments.filter((a) => a.status === status);
    }
    return this.appointments;
  }

  findOne(id: string): Appointment {
    const appointment = this.appointments.find((a) => a.id === id);
    if (!appointment) {
      throw new NotFoundException(`Cita con ID "${id}" no encontrada.`);
    }
    return appointment;
  }

  create(createAppointmentDto: CreateAppointmentDto): Appointment {
    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      ...createAppointmentDto,
      status: AppointmentStatus.PENDING,
      createdAt: new Date(),
    };
    this.appointments.push(newAppointment);
    return newAppointment;
  }

  updateStatus(id: string, status: AppointmentStatus): Appointment {
    const appointment = this.findOne(id);
    appointment.status = status;
    return appointment;
  }

  remove(id: string): { message: string; deletedId: string } {
    const index = this.appointments.findIndex((a) => a.id === id);
    if (index === -1) {
      throw new NotFoundException(`Cita con ID "${id}" no encontrada.`);
    }
    this.appointments.splice(index, 1);
    return { message: `Cita "${id}" cancelada/eliminada correctamente`, deletedId: id };
  }
}
