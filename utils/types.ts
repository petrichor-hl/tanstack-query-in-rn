export interface PaginationParams {
  _page: number;
  _limit: number;
}

export interface PaginationQueryParams {
  _page: string;
  _limit: string;
}

export interface ITodoItem {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
