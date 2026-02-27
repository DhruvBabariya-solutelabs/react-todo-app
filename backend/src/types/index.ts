import { Request } from 'express';

export interface AuthUser {
  id: number;
  username: string;
  email: string;
}

export interface AuthRequest<
  P = {},
  ResBody = any,
  ReqBody = any,
  ReqQuery = any
> extends Request<P, ResBody, ReqBody, ReqQuery> {
  user?: AuthUser;
}

export interface SignupBody {
  username: string;
  email: string;
  password: string;
}

export interface LoginBody {
  username: string;
  password: string;
}

export interface CreateTodoBody {
  text: string;
}

export interface UpdateTodoBody {
  text: string;
}
