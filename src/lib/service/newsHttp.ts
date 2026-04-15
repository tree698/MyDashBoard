import axios, { AxiosError, type AxiosResponse } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || '/api/news';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

export async function getRequest<T>(endpoint: string): Promise<T> {
  try {
    const response: AxiosResponse<T> = await apiClient.get(endpoint);
    return response.data;
  } catch (error) {
    handleError(error);
  }
}

export async function postRequest<TResponse, TPayload = unknown>(
  endpoint: string,
  payload: TPayload
): Promise<TResponse> {
  try {
    const response: AxiosResponse<TResponse> = await apiClient.post(
      endpoint,
      payload
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
}

export async function putRequest<TResponse, TPayload = unknown>(
  endpoint: string,
  payload: TPayload
): Promise<TResponse> {
  try {
    const response: AxiosResponse<TResponse> = await apiClient.put(
      endpoint,
      payload
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
}

export async function deleteRequest<TResponse, TPayload = unknown>(
  endpoint: string,
  payload: TPayload
): Promise<TResponse> {
  try {
    const response: AxiosResponse<TResponse> = await apiClient.delete(endpoint, {
      data: payload,
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
}

function handleError(error: unknown): never {
  const axiosError = error as AxiosError<{ message?: string }>;

  if (axiosError.response) {
    const status = axiosError.response.status;
    const message = axiosError.response.data?.message || 'An error occurred';
    throw new Error(`[${status}] ${message}`);
  }

  if (axiosError.request) {
    throw new Error('No response from server');
  }

  throw new Error('Request setup error');
}
