import { Component, OnInit } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';


@Component({
  selector: 'app-header',
  imports: [MenubarModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  items: MenuItem[] | undefined;


  ngOnInit() {
      this.items = [
          {
            label: 'Presentación',
            icon: 'pi pi-face-smile'
          },
          {
            label: 'Componentes',
            icon: 'pi pi-prime',
            items: [
              {
                label: 'Components',
                icon: 'pi pi-bolt'
              }
            ]
          },
          {
              label: 'Tecnologias',
              icon: 'pi pi-desktop'
          },
          {
            label: 'Autores',
            icon: 'pi pi-address-book'
          }
      ];
  }
}
