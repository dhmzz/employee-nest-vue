export interface ICommand {
  execute(): Promise<any>;
}

export interface ICommandHandler<T> {
  execute(command: T): Promise<any>;
}
