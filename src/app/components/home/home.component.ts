import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PanelModule } from "primeng/panel";
import { InputTextModule } from "primeng/inputtext";
import { FormsModule } from "@angular/forms";
import { ButtonModule } from "primeng/button";
import { NgIf } from "@angular/common";
import { ContatoService } from "../../services/contato.service";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    PanelModule,
    InputTextModule,
    FormsModule,
    ButtonModule,
    NgIf
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  labelNovoContato: string = "Salvar";
  nome: string = '';
  telefone: string = '';

  constructor(private contatoService: ContatoService, private router: Router) {}

  novoContato(): void {
    this.contatoService.add({
      nome: this.nome,
      telefone: this.telefone
    });

    this.router.navigate(['/lista']);
  }
}