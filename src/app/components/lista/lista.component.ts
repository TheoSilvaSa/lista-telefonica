import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router'; 
import { Contato, ContatoService } from '../../services/contato.service';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [CommonModule, PanelModule, ButtonModule, RouterLink], 
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.scss'
})
export class ListaComponent implements OnInit {
  
  contatos: Contato[] = [];

  constructor(private contatoService: ContatoService, private router: Router) {}

  ngOnInit(): void {
    this.contatos = this.contatoService.findAll();
  }

  visualizar(id: number | undefined): void {
    if (id !== undefined) {
      this.router.navigate(['/visualizar', id]);
    }
  }
}