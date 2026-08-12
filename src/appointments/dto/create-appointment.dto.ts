import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class CreateAppointmentDto {
  @ApiProperty({
    description: 'Nombre completo del cliente',
    example: 'Juan Pérez',
  })
  @IsString()
  @IsNotEmpty()
  customerName: string;

  @ApiProperty({
    description: 'Número de teléfono de contacto',
    example: '+51 987654321',
  })
  @IsString()
  @IsNotEmpty()
  customerPhone: string;

  @ApiProperty({
    description: 'Placa del vehículo',
    example: 'ABC-123',
  })
  @IsString()
  @IsNotEmpty()
  vehiclePlate: string;

  @ApiProperty({
    description: 'ID del servicio a reservar',
    example: 'srv-1',
  })
  @IsString()
  @IsNotEmpty()
  serviceId: string;

  @ApiProperty({
    description: 'Fecha y hora programada para la cita (formato ISO)',
    example: '2026-08-15T10:00:00.000Z',
  })
  @IsDateString()
  appointmentDate: string;
}
