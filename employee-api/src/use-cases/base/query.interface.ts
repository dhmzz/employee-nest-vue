export interface IQuery {
  execute(): Promise<any>;
}

export interface IQueryHandler<T> {
  execute(query: T): Promise<any>;
}
