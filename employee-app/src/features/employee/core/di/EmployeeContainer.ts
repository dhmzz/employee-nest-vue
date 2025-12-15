import { EmployeeDataSourceWebapi } from '../../data/datasource/EmployeeDataSourceWebapi';
import { EmployeeRepositoryImpl } from '../../data/repository/EmployeeRepositoryImpl';
import { EmployeeUsecasePaging } from '../../domain/usecases/EmployeeUsecasePaging';
import { EmployeeUsecaseGetById } from '../../domain/usecases/EmployeeUsecaseGetById';
import { EmployeeUsecaseAdd } from '../../domain/usecases/EmployeeUsecaseAdd';
import { EmployeeUsecaseUpdate } from '../../domain/usecases/EmployeeUsecaseUpdate';
import { EmployeeUsecaseDelete } from '../../domain/usecases/EmployeeUsecaseDelete';

export class EmployeeContainer {
  private static instance: EmployeeContainer;
  
  private dataSource = new EmployeeDataSourceWebapi();
  private repository = new EmployeeRepositoryImpl(this.dataSource);

  private constructor() {}

  static getInstance(): EmployeeContainer {
    if (!EmployeeContainer.instance) {
      EmployeeContainer.instance = new EmployeeContainer();
    }
    return EmployeeContainer.instance;
  }

  provideUsecasePaging() {
    return new EmployeeUsecasePaging(this.repository);
  }

  provideUsecaseGetById() {
    return new EmployeeUsecaseGetById(this.repository);
  }

  provideUsecaseAdd() {
    return new EmployeeUsecaseAdd(this.repository);
  }

  provideUsecaseUpdate() {
    return new EmployeeUsecaseUpdate(this.repository);
  }

  provideUsecaseDelete() {
    return new EmployeeUsecaseDelete(this.repository);
  }
}

export default EmployeeContainer.getInstance();
