import { expect } from '@playwright/test'

export function loginFunction(request, data){
const response = request.post('/auth/login', { data });
return response;
}

export function responseCodeFuction(response, responseCode){
expect(response.status()).toBe(responseCode);     
}

export function getAuthHeaders(token) {
  return {
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json'
    }
  };
}

export function createCartFunction(request, options){
const response = request.post('/carts/add', options);
return response;
}

export function updateProductFunction(request, productId, options){
const response = request.put(`/products/${productId}`, options);
return response;
}


export function getProductFunction(request, productId, headers){
const response = request.get(`/products/${productId}`, headers);
return response;
}