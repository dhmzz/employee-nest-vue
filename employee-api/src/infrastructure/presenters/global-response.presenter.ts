export class GlobalResponsePresenter {
  success(data: any, message: string = 'Success') {
    return {
      status: {
        code: 1,
        message,
      },
      data,
    };
  }

  successWithPagination(
    data: any[],
    total: number,
    page: number,
    limit: number,
    message: string = 'Success',
  ) {
    const totalPages = Math.ceil(total / limit);

    return {
      status: {
        code: 1,
        message,
      },
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  error(message: string = 'Error', code: number = 0) {
    return {
      status: {
        code,
        message,
      },
      data: null,
    };
  }
}
