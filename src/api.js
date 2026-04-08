import axios from 'axios';

export const USER_SERVICE_URL = 'http://172.16.53.236:8081/api';
export const FOOD_SERVICE_URL = 'http://172.16.53.11:8888';
export const ORDER_SERVICE_URL = 'http://172.16.52.133:8083';
export const PAYMENT_SERVICE_URL = 'http://172.16.52.133:8084';

export const userApi = axios.create({ baseURL: USER_SERVICE_URL });
export const foodApi = axios.create({ baseURL: FOOD_SERVICE_URL });
export const orderApi = axios.create({ baseURL: ORDER_SERVICE_URL });
export const paymentApi = axios.create({ baseURL: PAYMENT_SERVICE_URL });

const addAuth = (config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

[userApi, foodApi, orderApi, paymentApi].forEach(api => {
  api.interceptors.request.use(addAuth);
});
