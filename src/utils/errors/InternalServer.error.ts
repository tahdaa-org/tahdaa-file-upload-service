import { CustomError } from './CustomError.error';

export class InternalServerError extends CustomError {
  statusCode = 500;

  constructor(public message: string = 'Internal server error') {
    super(message);
    Object.setPrototypeOf(this, InternalServerError.prototype);
  }

  serializeErrors() {
    return [{ message: this.message }];
  }
}