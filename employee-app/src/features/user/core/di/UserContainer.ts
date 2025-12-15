import { UserDataSourceWebapi } from '../../data/datasource/UserDataSourceWebapi';
import { UserRepositoryImpl } from '../../data/repository/UserRepositoryImpl';
import { UserUsecasePaging } from '../../domain/usecases/UserUsecasePaging';
import { UserUsecaseGetById } from '../../domain/usecases/UserUsecaseGetById';
import { UserUsecaseAdd } from '../../domain/usecases/UserUsecaseAdd';
import { UserUsecaseUpdate } from '../../domain/usecases/UserUsecaseUpdate';
import { UserUsecaseDelete } from '../../domain/usecases/UserUsecaseDelete';

export class UserContainer {
  private static instance: UserContainer;
  
  private dataSource = new UserDataSourceWebapi();
  private repository = new UserRepositoryImpl(this.dataSource);

  private constructor() {}

  static getInstance(): UserContainer {
    if (!UserContainer.instance) {
      UserContainer.instance = new UserContainer();
    }
    return UserContainer.instance;
  }

  provideUsecasePaging() {
    return new UserUsecasePaging(this.repository);
  }

  provideUsecaseGetById() {
    return new UserUsecaseGetById(this.repository);
  }

  provideUsecaseAdd() {
    return new UserUsecaseAdd(this.repository);
  }

  provideUsecaseUpdate() {
    return new UserUsecaseUpdate(this.repository);
  }

  provideUsecaseDelete() {
    return new UserUsecaseDelete(this.repository);
  }
}

export default UserContainer.getInstance();
