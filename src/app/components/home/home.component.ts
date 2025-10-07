import { Component } from '@angular/core';
import { PanelModule } from "primeng/panel";
import { InputTextModule } from "primeng/inputtext";
import { FormsModule } from "@angular/forms";
import { ButtonModule } from "primeng/button"; // Corrigido de "Button" para "ButtonModule"
import { NgIf } from "@angular/common";
import { ContatoService } from "../../services/contato.service"; // Caminho ajustado

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    PanelModule,
    InputTextModule,
    FormsModule,
    ButtonModule,
    NgIf
  ], // [cite: 66]
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  labelNovoContato: string = "Salvar";
  nome: string = '';
  telefone: string = '';

  constructor(private contatoService: ContatoService) {}

  novoContato(): void {
    console.log(`Nome: ${this.nome}`);
    console.log(`Telefone: ${this.telefone}`);

    this.contatoService.add({ nome: this.nome, telefone: this.telefone });

    console.log(this.contatoService.findAll());
  }
}