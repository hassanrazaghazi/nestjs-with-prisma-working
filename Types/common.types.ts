import { Request, Response } from 'express';

export interface RequestTypes extends Request {
  body: any;
}

export type ResponseTypes = Response;
