import { DeepPartial } from 'typeorm';
import { AppException } from '../errors/app.exception';
import { ErrorCode } from '../enums/error-code.enum';
import { BaseRepository } from '../repositories/base.repository';

export abstract class BaseService<TEntity extends { id: string }> {
  protected constructor(
    protected readonly repository: BaseRepository<TEntity>,
    private readonly resourceName: string,
  ) {}

  findAll(): Promise<TEntity[]> {
    return this.repository.findAll();
  }

  async findById(id: string): Promise<TEntity> {
    const entity = await this.repository.findById(id);
    if (!entity) {
      throw new AppException(ErrorCode.ResourceNotFound, `${this.resourceName} was not found`, 404);
    }
    return entity;
  }

  create(data: DeepPartial<TEntity>): Promise<TEntity> {
    return this.repository.create(data);
  }

  async update(id: string, data: DeepPartial<TEntity>): Promise<TEntity> {
    const entity = await this.repository.update(id, data);
    if (!entity) {
      throw new AppException(ErrorCode.ResourceNotFound, `${this.resourceName} was not found`, 404);
    }
    return entity;
  }

  async delete(id: string): Promise<void> {
    if (!(await this.repository.delete(id))) {
      throw new AppException(ErrorCode.ResourceNotFound, `${this.resourceName} was not found`, 404);
    }
  }
}
