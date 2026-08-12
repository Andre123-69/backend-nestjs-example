import { ApiProperty } from '@nestjs/swagger';

export enum AppointmentStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export class Appointment {
  @ApiProperty({
    description: 'Identificador único de la cita',
    example: 'apt-501',
  })
  id: string;

  @ApiProperty({
    description: 'Nombre del cliente',
    example: 'Juan Pérez',
  })
  customerName: string;

  @ApiProperty({
    description: 'Teléfono del cliente',
    example: '+51 987654321',
  })
  customerPhone: string;

  @ApiProperty({
    description: 'Placa del vehículo',
    example: 'ABC-123',
  })
  vehiclePlate: string;

  @ApiProperty({
    description: 'ID del servicio reservado',
    example: 'srv-1',
  })
  serviceId: string;

  @ApiProperty({
    description: 'Fecha y hora programada',
    example: '2026-08-15T10:00:00.000Z',
  })
  appointmentDate: string;

  @ApiProperty({
    description: 'Estado actual de la cita',
    enum: AppointmentStatus,
    example: AppointmentStatus.PENDING,
  })
  status: AppointmentStatus;

  @ApiProperty({
    description: 'Fecha de registro de la reserva',
    example: '2026-08-12T07:00:00.000Z',
  })
  createdAt: Date;
}
