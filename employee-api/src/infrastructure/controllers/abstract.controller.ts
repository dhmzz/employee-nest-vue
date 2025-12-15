import { GlobalResponsePresenter } from '../presenters/global-response.presenter';

export abstract class AbstractController {
  protected responsePresenter: GlobalResponsePresenter;

  constructor() {
    this.responsePresenter = new GlobalResponsePresenter();
  }

  protected getCurrentUser(request: any) {
    return request.user;
  }

  protected getCurrentUserId(request: any): number {
    return request.user?.userId;
  }
}
