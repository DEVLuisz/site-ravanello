// Erro com status HTTP, tratado pelo middleware de erro em app.js.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
