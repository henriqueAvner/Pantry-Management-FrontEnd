import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_PATH } from '../../environments/environment';
import { IProduto } from '../models/IProduto';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Produto {
  
  constructor(private httpClient: HttpClient){}

  obterTodos(){
    return firstValueFrom(this.httpClient.get<IProduto[]>(`${API_PATH}products`));
  }

  obterPorId(id: number | undefined) {
    return firstValueFrom(this.httpClient.get<IProduto>(`${API_PATH}products/${id}`));
  }

  adicionar(produto: IProduto) {
    return firstValueFrom(this.httpClient.post<IProduto>(`${API_PATH}products`, produto));

  }

  atualizar(produto: IProduto) {
    return firstValueFrom(this.httpClient.put<IProduto>(`${API_PATH}products/${produto.id}`, produto));
  }

  deletar(id: number | undefined) {
    return firstValueFrom(this.httpClient.delete<void>(`${API_PATH}products/${id}`));
  }
}
