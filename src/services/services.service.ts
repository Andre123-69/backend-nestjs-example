import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateServiceDto, ServiceCategory } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { CarWashService } from './entities/service.entity';

@Injectable()
export class ServicesService {
  private services: CarWashService[] = [
    {
      id: 'srv-1',
      name: 'Lavado Express Exterior',
      description: 'Enjuague con hidrolavadora, champú activo, secado a mano y brillo de llantas.',
      price: 15.0,
      durationMinutes: 20,
      category: ServiceCategory.EXPRESS,
      isActive: true,
      createdAt: new Date('2026-01-10T10:00:00Z'),
    },
    {
      id: 'srv-2',
      name: 'Detallado Interior Profundo',
      description: 'Limpieza de tapicería a vapor, desinfección con ozono y acondicionado de plásticos.',
      price: 60.0,
      durationMinutes: 90,
      category: ServiceCategory.INTERIOR,
      isActive: true,
      createdAt: new Date('2026-01-12T11:30:00Z'),
    },
    {
      id: 'srv-3',
      name: 'Tratamiento Cerámico 9H',
      description: 'Corrección de pintura de 2 pasos y aplicación de recubrimiento cerámico de alta durabilidad.',
      price: 250.0,
      durationMinutes: 240,
      category: ServiceCategory.CERAMIC_COATING,
      isActive: true,
      createdAt: new Date('2026-02-01T09:00:00Z'),
    },
  ];

  findAll(category?: ServiceCategory): CarWashService[] {
    if (category) {
      return this.services.filter((s) => s.category === category);
    }
    return this.services;
  }

  findOne(id: string): CarWashService {
    const service = this.services.find((s) => s.id === id);
    if (!service) {
      throw new NotFoundException(`Servicio con ID "${id}" no encontrado.`);
    }
    return service;
  }

  create(createServiceDto: CreateServiceDto): CarWashService {
    const newService: CarWashService = {
      id: `srv-${Date.now()}`,
      ...createServiceDto,
      isActive: true,
      createdAt: new Date(),
    };
    this.services.push(newService);
    return newService;
  }

  update(id: string, updateServiceDto: UpdateServiceDto): CarWashService {
    const service = this.findOne(id);
    Object.assign(service, updateServiceDto);
    return service;
  }

  remove(id: string): { message: string; deletedId: string } {
    const index = this.services.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException(`Servicio con ID "${id}" no encontrado.`);
    }
    this.services.splice(index, 1);
    return { message: `Servicio "${id}" eliminado correctamente`, deletedId: id };
  }
}
