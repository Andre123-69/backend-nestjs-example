import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateServiceDto, ServiceCategory } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { CarWashService } from './entities/service.entity';
import { ServicesService } from './services.service';

@ApiTags('Servicios de Carwash')
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get()
  @ApiOperation({
    summary: 'Obtener todos los servicios de lavado',
    description: 'Retorna la lista completa de servicios disponible. Se puede filtrar opcionalmente por categoría.',
  })
  @ApiQuery({
    name: 'category',
    required: false,
    enum: ServiceCategory,
    description: 'Categoría opcional para filtrar los servicios',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de servicios devuelta exitosamente.',
    type: [CarWashService],
  })
  findAll(@Query('category') category?: ServiceCategory): CarWashService[] {
    return this.servicesService.findAll(category);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un servicio específico por su ID' })
  @ApiParam({
    name: 'id',
    description: 'Identificador del servicio',
    example: 'srv-1',
  })
  @ApiResponse({
    status: 200,
    description: 'Servicio encontrado.',
    type: CarWashService,
  })
  @ApiResponse({
    status: 404,
    description: 'El servicio solicitado no existe.',
  })
  findOne(@Param('id') id: string): CarWashService {
    return this.servicesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo servicio de lavado' })
  @ApiBody({ type: CreateServiceDto })
  @ApiResponse({
    status: 210,
    description: 'Servicio creado exitosamente.',
    type: CarWashService,
  })
  @ApiResponse({
    status: 400,
    description: 'Petición inválida o datos faltantes.',
  })
  create(@Body() createServiceDto: CreateServiceDto): CarWashService {
    return this.servicesService.create(createServiceDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar información de un servicio' })
  @ApiParam({
    name: 'id',
    description: 'Identificador del servicio a actualizar',
    example: 'srv-1',
  })
  @ApiBody({ type: UpdateServiceDto })
  @ApiResponse({
    status: 200,
    description: 'Servicio actualizado correctamente.',
    type: CarWashService,
  })
  @ApiResponse({
    status: 404,
    description: 'Servicio no encontrado.',
  })
  update(
    @Param('id') id: string,
    @Body() updateServiceDto: UpdateServiceDto,
  ): CarWashService {
    return this.servicesService.update(id, updateServiceDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Eliminar un servicio existente' })
  @ApiParam({
    name: 'id',
    description: 'ID del servicio a eliminar',
    example: 'srv-1',
  })
  @ApiResponse({
    status: 200,
    description: 'Servicio eliminado con éxito.',
  })
  @ApiResponse({
    status: 404,
    description: 'Servicio no encontrado.',
  })
  remove(@Param('id') id: string) {
    return this.servicesService.remove(id);
  }
}
