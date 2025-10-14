import { Injectable } from '@angular/core';

export interface Contato {
  id?: number;
  nome: string;
  telefone: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContatoService {

  listaContatos: Contato[] = [];
  private id = 0;

  constructor() { }

  add(contato: Contato): void {
    contato.id = this.proximoId();
    this.listaContatos.push(contato);
  }

  findAll(): Contato[] {
    return this.listaContatos;
  }

  private proximoId(): number {
    return this.id++;
  }

  findById(id: number): Contato | undefined {
    return this.listaContatos.find(contato => contato.id === id);
  }
}