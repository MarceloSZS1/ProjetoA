import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 1. IMPORTADO O FormsModule
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

// A interface Professional está correta
export interface Professional {
  name: string;
  avatarUrl: string;
  isVerified: boolean;
  rating: number;
  jobCount: number;
  tags: string[];
  description: string;
  price: number;
  experience: number;
}

@Component({
  selector: 'app-principal', // 2. SELETOR CORRIGIDO (ponto por hífen)
  templateUrl: './principal.page.html', // 3. CAMINHO CORRIGIDO (adicionado ./)
  styleUrls: ['./principal.page.scss'],  // 3. CAMINHO CORRIGIDO (adicionado ./)
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule] // 1. ADICIONADO FormsModule
})
export class PrincipalPage { // 4. NOME DA CLASSE CORRIGIDO

  // Variáveis para os filtros (ESTAVAM FALTANDO NO SEU CÓDIGO)
  minRating = 0;
  maxPrice = 100;

  // Lista de profissionais (ESTAVAM FALTANDO NO SEU CÓDIGO)
  professionals: Professional[] = [
    {
      name: 'Carlos Silva',
      avatarUrl: 'https://ionicframework.com/docs/img/demos/avatar.svg',
      isVerified: true,
      rating: 4.5,
      jobCount: 15,
      tags: ['Eletricista'],
      description: 'Especialista em instalações elétricas residenciais e comerciais.',
      price: 60,
      experience: 8
    },
    {
      name: 'Ana Pereira',
      avatarUrl: 'https://ionicframework.com/docs/img/demos/avatar.svg',
      isVerified: false,
      rating: 5,
      jobCount: 32,
      tags: ['Jardineiro', 'Limpeza'],
      description: 'Serviços de jardinagem e limpeza pós-obra.',
      price: 35,
      experience: 5
    },
    {
      name: 'João Mendes',
      avatarUrl: 'https://ionicframework.com/docs/img/demos/avatar.svg',
      isVerified: true,
      rating: 4,
      jobCount: 21,
      tags: ['Pedreiro', 'Pintor'],
      description: 'Reformas residenciais e comerciais com qualidade e pontualidade.',
      price: 45,
      experience: 10
    }
  ];

  constructor() { }

  // Função para gerar as estrelas (ESTAVA FALTANDO NO SEU CÓDIGO)
  getStars(rating: number) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    return {
      full: Array(fullStars),
      half: halfStar,
      empty: Array(emptyStars)
    };
  }
}