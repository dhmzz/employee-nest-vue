import { ICommandHandler } from './command.interface';

export abstract class BaseCreateCommandHandler<T> implements ICommandHandler<T> {
  constructor(protected readonly repository: any) {}

  abstract execute(command: T): Promise<any>;
}
