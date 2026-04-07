class ApiResponse {
  constructor(success, message = '', data = null) {
    this.success = success;
    this.message = message;
    this.data = data;
  }

  static success(message = '', data = null) {
    return new ApiResponse(true, message, data);
  }

  static error(message = 'An error occurred') {
    return new ApiResponse(false, message);
  }

  static created(message = 'Resource created successfully', data = null) {
    return new ApiResponse(true, message, data);
  }

  static updated(message = 'Resource updated successfully', data = null) {
    return new ApiResponse(true, message, data);
  }

  static deleted(message = 'Resource deleted successfully') {
    return new ApiResponse(true, message);
  }
}

module.exports = ApiResponse;