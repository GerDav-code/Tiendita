import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './formularios.html',

  styles: [`

    :host{
      display:block;
      padding:30px;
      background:#f5f7fb;
      min-height:100vh;
      font-family:Arial, Helvetica, sans-serif;
    }

    .form-container{
      background:white;
      padding:30px;
      border-radius:20px;
      box-shadow:0 4px 15px rgba(0,0,0,0.08);
      max-width:1000px;
      margin:auto;
    }

    .form-header{
      display:flex;
      justify-content:space-between;
      align-items:center;
      margin-bottom:30px;
      gap:20px;
      flex-wrap:wrap;
    }

    .form-header h1{
      margin:0;
      font-size:32px;
      color:#1e293b;
    }

    .form-header p{
      margin-top:5px;
      color:#64748b;
    }

    .btn-back{
      background:#e2e8f0;
      border:none;
      padding:12px 20px;
      border-radius:10px;
      cursor:pointer;
      font-weight:bold;
      transition:.3s;
    }

    .btn-back:hover{
      background:#cbd5e1;
    }

    .form-grid{
      display:grid;
      grid-template-columns:repeat(auto-fit, minmax(250px,1fr));
      gap:20px;
    }

    .form-group{
      display:flex;
      flex-direction:column;
    }

    .form-group label{
      margin-bottom:8px;
      font-weight:600;
      color:#334155;
    }

    .form-group input,
    .form-group select,
    .form-group textarea{
      padding:14px;
      border:1px solid #cbd5e1;
      border-radius:12px;
      outline:none;
      font-size:15px;
      transition:.3s;
    }

    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus{
      border-color:#2563eb;
      box-shadow:0 0 0 3px rgba(37,99,235,.15);
    }

    textarea{
      resize:none;
    }

    .full-width{
      grid-column:1 / -1;
    }

    .buttons{
      display:flex;
      justify-content:flex-end;
      gap:15px;
      margin-top:30px;
      flex-wrap:wrap;
    }

    .btn-cancel{
      background:#ef4444;
      color:white;
      border:none;
      padding:14px 22px;
      border-radius:12px;
      cursor:pointer;
      font-weight:bold;
      transition:.3s;
    }

    .btn-cancel:hover{
      background:#dc2626;
    }

    .btn-save{
      background:#2563eb;
      color:white;
      border:none;
      padding:14px 22px;
      border-radius:12px;
      cursor:pointer;
      font-weight:bold;
      transition:.3s;
    }

    .btn-save:hover{
      background:#1d4ed8;
    }

    .btn-save:disabled{
      background:#94a3b8;
      cursor:not-allowed;
    }

  `],

  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Formularios {

  product = {
    name: '',
    category: '',
    price: null,
    stock: null,
    image: '',
    description: ''
  };

  saveProduct() {

    console.log('Producto guardado:', this.product);

    alert('Producto agregado correctamente');

    this.product = {
      name: '',
      category: '',
      price: null,
      stock: null,
      image: '',
      description: ''
    };

  }

}
