import { Component, OnDestroy, AfterViewInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonAvatar,
  IonButton,
  IonButtons,
  IonImg,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCol,
  IonGrid,
  IonRow,
  IonChip,
  IonIcon,
 } from '@ionic/angular/standalone';
import * as L from 'leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/images/marker-icon.png';
import 'leaflet/dist/images/marker-shadow.png';

delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: '../assets/leaflet/marker-icon-2x.png',
  iconUrl: '../assets/leaflet/marker-icon.png',
  shadowUrl: '../assets/lifelet/marker-shadow.png',
});



@Component({
  selector: 'app-mapa',
  templateUrl: './mapa.page.html',
  styleUrls: ['./mapa.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonAvatar,
    IonButton,
    IonButtons,
    IonImg,
    IonItem,
    IonLabel,
    IonList,
    IonModal,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonCol,
    IonGrid,
    IonRow,
    IonChip,
    IonIcon
  ]
})

export class MapaPage implements AfterViewInit, OnDestroy {
  private map: L.Map | undefined;

  @ViewChild(IonModal) modal!: IonModal;
  presentingElement: HTMLElement | null = null;

  ngAfterViewInit(): void {
      this.presentingElement = document.querySelector('ion-app');
      setTimeout(() => {
      this.loadMap();
    }, 300);
  }

  loadMap() {
    // Cria o mapa e define coordenadas iniciais
    this.map = L.map('map').setView([-22.9068, -43.1729], 13); // Rio de Janeiro

    // Adiciona o tile layer do OpenStreetMap (grátis)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contribuidores',
    }).addTo(this.map);

    const marker = L.marker([-22.9068, -43.1729]).addTo(this.map);

    marker.on('click', () => {
      this.modal.present();
    });
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }
}