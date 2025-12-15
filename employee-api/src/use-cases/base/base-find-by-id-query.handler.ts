import { IQueryHandler } from './query.interface';

export abstract class BaseFindByIdQueryHandler<T> implements IQueryHandler<T> {
  constructor(protected readonly repository: any) {}

  abstract execute(query: T): Promise<any>;
}
