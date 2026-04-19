export class SyncApiError extends Error {
  status: number
  statusText: string

  constructor(message: string, status: number, statusText: string) {
    super(message)
    this.name = 'SyncApiError'
    this.status = status
    this.statusText = statusText
  }
}

export class SyncApiClientError extends SyncApiError {
  constructor(message: string, status: number) {
    super(message, status, 'Client Error')
    this.name = 'SyncApiClientError'
  }
}

export class SyncApiServerError extends SyncApiError {
  constructor(message: string, status: number) {
    super(message, status, 'Server Error')
    this.name = 'SyncApiServerError'
  }
}

export class SyncApiGatewayError extends SyncApiError {
  constructor(message: string = 'Integration server unreachable') {
    super(message, 502, 'Bad Gateway')
    this.name = 'SyncApiGatewayError'
  }
}

export function isSyncApiError(error: unknown): error is SyncApiError {
  return error instanceof SyncApiError
}

export function getErrorMessage(error: unknown): string {
  if (isSyncApiError(error)) {
    return error.message
  }
  if (error instanceof Error) {
    return error.message
  }
  return 'An unknown error occurred'
}