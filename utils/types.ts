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

export interface IPostItem {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface ICommentItem {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}
