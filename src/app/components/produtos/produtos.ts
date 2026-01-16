import { Component } from '@angular/core';
import { Produto } from '../../service/produto.service';
import { IProduto } from '../../models/IProduto';

import { FormsModule } from '@angular/forms';
import { NgForOf, NgIf } from '@angular/common';

@Component({
  selector: 'app-produtos',
  imports: [NgForOf, NgIf, FormsModule],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css',
})
export class Produtos {

  novoProduto: IProduto = {
  productName: '',
  productQuantity: 0,
  buyerId: 0,
  expiresIn: ''
  };

  produtos: IProduto[] = [];
  produtoSelecionado?: IProduto;

  mostrarFormAdicionar = false;
  mostrarFormAtualizar = false;
  mostrarFormDeletar = false;
  mostrarFormBuscar = false;

  idParaBuscar: number = 0;
  idParaDeletar: number = 0;

  produtoParaAtualizar: IProduto = {
  id: 0,
  productName: '',
  productQuantity: 0,
  buyerId: 0,
  expiresIn: ''
  };
mensagem: string = '';

constructor(private produtoService: Produto){}

  obterTodosProdutos(){
    this.mostrarFormAdicionar = false;
    this.mostrarFormAtualizar = false;
    this.mostrarFormDeletar = false;

    this.produtoService.obterTodos()
    .then(produtos => {
      this.produtos = produtos;
      this.produtoSelecionado = undefined;
    });
  }

  obterUmProduto() {
    if(!this.mostrarFormBuscar) {
      this.mostrarFormBuscar = true;
      this.mostrarFormAdicionar = false;
      this.mostrarFormAtualizar = false;
      this.mostrarFormDeletar = false;
    } else {
      this.produtoService.obterPorId(this.idParaBuscar)
      .then(produto => {
        this.produtoSelecionado = produto;
        this.produtos = [];
        this.mensagem = 'Produto encontrado!';
      })
      .catch(error => {
        this.mensagem = 'Produto não encontrado!';
      });
    }
  }

  adicionarProduto() {
      if (!this.mostrarFormAdicionar) {
      this.mostrarFormAdicionar = true;
      this.mostrarFormBuscar = false;
      this.mostrarFormAtualizar = false;
      this.mostrarFormDeletar = false;
    } else {
      this.produtoService.adicionar(this.novoProduto)
      .then(produto => {
        this.mensagem = 'Produto adicionado com sucesso!';
        this.novoProduto = { productName: '', productQuantity: 0, buyerId: 0, expiresIn: '' };
        this.obterTodosProdutos();
      })
      .catch(error => {
        this.mensagem = 'Erro ao adicionar produto!';
      });
    }
  }

  atualizar() {
    if (!this.mostrarFormAtualizar) {
      this.mostrarFormAtualizar = true;
      this.mostrarFormAdicionar = false;
      this.mostrarFormBuscar = false;
      this.mostrarFormDeletar = false;
    } else {
      this.produtoService.atualizar(this.produtoParaAtualizar)
      .then(produto => {
        this.mensagem = 'Produto atualizado com sucesso!';
        this.obterTodosProdutos();
      })
      .catch(error => {
        this.mensagem = 'Erro ao atualizar produto!';
      });
    }
  }

    deletar(){
    if (!this.mostrarFormDeletar) {
      this.mostrarFormDeletar = true;
      this.mostrarFormAdicionar = false;
      this.mostrarFormBuscar = false;
      this.mostrarFormAtualizar = false;
    } else {
      this.produtoService.deletar(this.idParaDeletar)
      .then(() => {
        this.mensagem = 'Produto removido com sucesso!';
        this.obterTodosProdutos();
      })
      .catch(error => {
        this.mensagem = 'Erro ao remover produto!';
      });
    }
  }

}
