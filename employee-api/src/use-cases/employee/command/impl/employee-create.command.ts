export class EmployeeCreateCommand {
  constructor(
    public readonly noreg: string,
    public readonly name: string,
    public readonly email?: string,
    public readonly phone?: string,
    public readonly position?: string,
    public readonly photo?: string,
    public readonly createdBy?: number,
  ) {}
}
