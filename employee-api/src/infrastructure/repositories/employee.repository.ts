import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IEmployeeRepository } from '../../domain/repositories/employee.repository.interface';
import { Employee } from '../../domain/entities/employee.entity';
import { EmployeeEntity } from '../entities/employee.entity';

@Injectable()
export class EmployeeRepository implements IEmployeeRepository {
  constructor(
    @InjectRepository(EmployeeEntity)
    private readonly employeeRepository: Repository<EmployeeEntity>,
  ) {}

  async create(employee: Partial<Employee>): Promise<Employee> {
    const newEmployee = this.employeeRepository.create(employee);
    return await this.employeeRepository.save(newEmployee);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    filters?: any,
  ): Promise<{ data: Employee[]; total: number }> {
    const skip = (page - 1) * limit;

    const queryBuilder = this.employeeRepository
      .createQueryBuilder('employee')
      .leftJoinAndSelect('employee.creator', 'user');

    // Apply filters if provided
    if (filters?.position) {
      queryBuilder.andWhere('employee.position = :position', {
        position: filters.position,
      });
    }

    if (filters?.search) {
      queryBuilder.andWhere(
        '(employee.name LIKE :search OR employee.noreg LIKE :search OR employee.email LIKE :search)',
        { search: `%${filters.search}%` },
      );
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('employee.createdAt', 'DESC')
      .getManyAndCount();

    return { data, total };
  }

  async findById(noreg: string): Promise<Employee | null> {
    return await this.employeeRepository.findOne({
      where: { noreg },
      relations: ['creator'],
    });
  }

  async update(noreg: string, employee: Partial<Employee>): Promise<Employee> {
    await this.employeeRepository.update(noreg, employee);
    return await this.findById(noreg);
  }

  async delete(noreg: string): Promise<boolean> {
    const result = await this.employeeRepository.delete(noreg);
    return result.affected > 0;
  }
}
