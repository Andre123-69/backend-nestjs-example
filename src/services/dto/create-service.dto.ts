import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export enum ServiceCategory {
  EXPRESS = 'EXPRESS',
  FULL_DETAIL = 'FULL_DETAIL',
  INTERIOR = 'INTERIOR',
  CERAMIC_COATING = 'CERAMIC_COATING',
}

export class CreateServiceDto {
  @ApiProperty({
    description: 'Nombre del servicio de carwash',
    example: 'Lavado General Premium',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({
    description: 'Descripción detallada de lo que incluye el servicio',
    example: 'Lavado exterior con shampoo con cera, aspirado de interiores y abrillantado de llantas.',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Precio del servicio en USD',
    example: 25.5,
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({
    description: 'Tiempo estimado de duración en minutos',
    example: 45,
    minimum: 5,
  })
  @IsNumber()
  @Min(5)
  durationMinutes: number;

  @ApiProperty({
    description: 'Categoría del servicio de lavado',
    enum: ServiceCategory,
    example: ServiceCategory.EXPRESS,
  })
  @IsEnum(ServiceCategory)
  category: ServiceCategory;
}
