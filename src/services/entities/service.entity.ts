import { ApiProperty } from '@nestjs/swagger';
import { ServiceCategory } from '../dto/create-service.dto';

export class CarWashService {
  @ApiProperty({
    description: 'Identificador único del servicio',
    example: 'srv-101',
  })
  id: string;

  @ApiProperty({
    description: 'Nombre del servicio',
    example: 'Lavado General Premium',
  })
  name: string;

  @ApiProperty({
    description: 'Descripción detallada',
    example: 'Lavado exterior con shampoo con cera, aspirado de interiores y abrillantado de llantas.',
    nullable: true,
  })
  description?: string;

  @ApiProperty({
    description: 'Precio en USD',
    example: 25.5,
  })
  price: number;

  @ApiProperty({
    description: 'Duración estimada en minutos',
    example: 45,
  })
  durationMinutes: number;

  @ApiProperty({
    description: 'Categoría del servicio',
    enum: ServiceCategory,
    example: ServiceCategory.EXPRESS,
  })
  category: ServiceCategory;

  @ApiProperty({
    description: 'Estado de disponibilidad del servicio',
    example: true,
  })
  isActive: boolean;

  @ApiProperty({
    description: 'Fecha de creación del registro',
    example: '2026-08-12T07:00:00.000Z',
  })
  createdAt: Date;
}
