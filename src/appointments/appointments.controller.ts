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
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { Appointment, AppointmentStatus } from './entities/appointment.entity';

@ApiTags('Citas y Reservas')
@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Get()
  @ApiOperation({
    summary: 'Listar citas de lavado',
    description: 'Obtiene el listado de citas registradas. Se puede filtrar opcionalmente por estado.',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: AppointmentStatus,
    description: 'Filtrar citas por su estado actual',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de citas obtenida con éxito.',
    type: [Appointment],
  })
  findAll(@Query('status') status?: AppointmentStatus): Appointment[] {
    return this.appointmentsService.findAll(status);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener detalle de una cita' })
  @ApiParam({
    name: 'id',
    description: 'ID de la cita',
    example: 'apt-1',
  })
  @ApiResponse({
    status: 200,
    description: 'Cita encontrada.',
    type: Appointment,
  })
  @ApiResponse({
    status: 404,
    description: 'Cita no encontrada.',
  })
  findOne(@Param('id') id: string): Appointment {
    return this.appointmentsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Agendar una nueva cita de lavado' })
  @ApiBody({ type: CreateAppointmentDto })
  @ApiResponse({
    status: 201,
    description: 'Cita agendada exitosamente.',
    type: Appointment,
  })
  @ApiResponse({
    status: 400,
    description: 'Datos de la cita no válidos.',
  })
  create(@Body() createAppointmentDto: CreateAppointmentDto): Appointment {
    return this.appointmentsService.create(createAppointmentDto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Cambiar el estado de una cita' })
  @ApiParam({
    name: 'id',
    description: 'ID de la cita',
    example: 'apt-1',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          enum: Object.values(AppointmentStatus),
          example: AppointmentStatus.COMPLETED,
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Estado de la cita actualizado correctamente.',
    type: Appointment,
  })
  @ApiResponse({
    status: 404,
    description: 'Cita no encontrada.',
  })
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: AppointmentStatus,
  ): Appointment {
    return this.appointmentsService.updateStatus(id, status);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancelar/Eliminar una cita' })
  @ApiParam({
    name: 'id',
    description: 'ID de la cita',
    example: 'apt-1',
  })
  @ApiResponse({
    status: 200,
    description: 'Cita eliminada exitosamente.',
  })
  @ApiResponse({
    status: 404,
    description: 'Cita no encontrada.',
  })
  remove(@Param('id') id: string) {
    return this.appointmentsService.remove(id);
  }
}
