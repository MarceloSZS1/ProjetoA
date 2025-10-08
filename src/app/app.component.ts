import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule, RouterLink, RouterLinkActive, CommonModule],
})
export class AppComponent {

  // Array com as páginas da navegação do menu
  public appPages = [
    { title: 'Dashboard', url: '/tabs/principal', icon: 'home-outline' },
    { title: 'Buscar Serviços', url: '/tabs/principal', icon: 'search-outline' }, // Link para a mesma página por enquanto
    { title: 'Mensagens', url: '/tabs/mapa', icon: 'chatbubble-ellipses-outline' }, // Link de exemplo
    { title: 'Agendamentos', url: '/tabs/calendario', icon: 'calendar-outline' }, // Link de exemplo
    { title: 'Perfil', url: '/perfil', icon: 'person-outline' }, // Você precisará criar a página 'perfil'
  ];

  constructor() {}
}