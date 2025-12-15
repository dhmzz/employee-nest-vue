export interface UserEntity {
  id: number;
  name: string;
  username: string;
  password?: string;
  role: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserFilterEntity {
  role?: string;
  search?: string;
}

export interface UserPaginationEntity {
  data: UserEntity[];
  total: number;
  page: number;
  limit: number;
}
