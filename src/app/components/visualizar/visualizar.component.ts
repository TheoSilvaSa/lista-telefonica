import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Contato, ContatoService } from '../../services/contato.service';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-visualizar',
  standalone: true,
  imports: [CommonModule, PanelModule, ButtonModule, RouterLink],
  templateUrl: './visualizar.component.html',
  styleUrl: './visualizar.component.scss'
})
export class VisualizarComponent implements OnInit {

  contato: Contato | undefined;

  constructor(
    private activatedRoute: ActivatedRoute,
    private contatoService: ContatoService
  ) {}

  ngOnInit(): void {
    const idParam = this.activatedRoute.snapshot.paramMap.get('id');
    
    if (idParam) {

      const id = +idParam; 
      this.contato = this.contatoService.findById(id);
    }
  }
}