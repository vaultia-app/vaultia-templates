import { DeepPartial, FindOptionsWhere, Repository } from 'typeorm';

export abstract class BaseRepository<TEntity extends { id: string }> {
  protected constructor(protected readonly repository: Repository<TEntity>) {}

  findById(id: string): Promise<TEntity | null> {
    return this.repository.findOne({ where: { id } as FindOptionsWhere<TEntity> });
  }

  findAll(): Promise<TEntity[]> {
    return this.repository.find();
  }

  async create(data: DeepPartial<TEntity>): Promise<TEntity> {
    return this.repository.save(this.repository.create(data));
  }

  async update(id: string, data: DeepPartial<TEntity>): Promise<TEntity | null> {
    await this.repository.update(id, data as never);
    return this.findById(id);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
