import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: false,
})
export class RegistroPage implements OnInit {

  mascota = {
    nombre: '',
    tipo: '',
    edad: null,
    propietario: ''
  };

  constructor() {
  }


  ngOnInit() {
  }

  registrarMascota(formulario: NgForm) {

    console.log('Mascota registrada correctamente');

    console.log('Datos de la mascota:', this.mascota);

    console.log('Estado del formulario:', formulario);
  }


}
