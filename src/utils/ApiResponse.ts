export class ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  constructor(data?: T, message?: string) {
    this.success = true;
    this.data = data;
    this.message = message;
  }
}
