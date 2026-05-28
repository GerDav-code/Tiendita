import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './formularios.html',

  styles: [`

    *{
      box-sizing:border-box;
    }

    :host{
      display:block;
      min-height:100vh;
      padding:40px 20px;
      font-family:Arial, Helvetica, sans-serif;
      background:
      linear-gradient(135deg,#0f172a,#1e293b,#334155);
      position:relative;
      overflow:hidden;
    }

    /* FONDOS DECORATIVOS */

    .background-shapes{
      position:absolute;
      inset:0;
      overflow:hidden;
      z-index:0;
    }

    .shape{
      position:absolute;
      border-radius:50%;
      filter:blur(80px);
      opacity:.35;
    }

    .shape.one{
      width:350px;
      height:350px;
      background:#3b82f6;
      top:-100px;
      left:-80px;
    }

    .shape.two{
      width:300px;
      height:300px;
      background:#8b5cf6;
      bottom:-100px;
      right:-80px;
    }

    /* CONTENEDOR */

    .form-container{
      position:relative;
      z-index:1;
      max-width:1050px;
      margin:auto;
      padding:40px;
      border-radius:30px;

      background:rgba(255,255,255,0.10);
      backdrop-filter:blur(18px);

      border:1px solid rgba(255,255,255,.15);

      box-shadow:
      0 10px 40px rgba(0,0,0,.35);
    }

    /* HEADER */

    .form-header{
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:20px;
      margin-bottom:40px;
      flex-wrap:wrap;
    }

    .badge{
      display:inline-block;
      padding:8px 16px;
      border-radius:30px;
      background:rgba(59,130,246,.18);
      color:#93c5fd;
      font-size:13px;
      font-weight:bold;
      margin-bottom:15px;
      border:1px solid rgba(147,197,253,.25);
    }

    .header-text h1{
      margin:0;
      color:white;
      font-size:40px;
      font-weight:800;
      letter-spacing:.5px;
    }

    .header-text p{
      margin-top:12px;
      color:#cbd5e1;
      max-width:600px;
      line-height:1.6;
      font-size:15px;
    }

    /* BOTÓN VOLVER */

    .btn-back{
      border:none;
      padding:14px 24px;
      border-radius:14px;
      cursor:pointer;
      font-weight:bold;
      font-size:14px;

      background:rgba(255,255,255,.12);
      color:white;

      border:1px solid rgba(255,255,255,.18);

      transition:.3s;
    }

    .btn-back:hover{
      transform:translateY(-3px);
      background:rgba(255,255,255,.20);
    }

    /* GRID */

    .form-grid{
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
      gap:25px;
    }

    /* INPUTS */

    .form-group{
      display:flex;
      flex-direction:column;
    }

    .form-group label{
      margin-bottom:10px;
      color:#f8fafc;
      font-weight:600;
      font-size:14px;
    }

    .form-group input,
    .form-group select,
    .form-group textarea{
      width:100%;
      padding:16px;
      border-radius:16px;
      border:1px solid rgba(255,255,255,.15);

      background:rgba(255,255,255,.08);

      color:white;
      font-size:15px;

      outline:none;
      transition:.3s;
    }

    .form-group input::placeholder,
    .form-group textarea::placeholder{
      color:#cbd5e1;
    }

    .form-group select{
      color:#e2e8f0;
    }

    .form-group option{
      color:black;
    }

    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus{
      border-color:#60a5fa;

      box-shadow:
      0 0 0 4px rgba(96,165,250,.20);

      transform:scale(1.01);
    }

    textarea{
      resize:none;
    }

    .full-width{
      grid-column:1 / -1;
    }

    /* BOTONES */

    .buttons{
      margin-top:40px;
      display:flex;
      justify-content:flex-end;
      gap:16px;
      flex-wrap:wrap;
    }

    .btn-cancel,
    .btn-save{
      border:none;
      padding:16px 26px;
      border-radius:16px;
      font-size:15px;
      font-weight:bold;
      cursor:pointer;
      transition:.3s;
    }

    .btn-cancel{
      background:linear-gradient(135deg,#ef4444,#dc2626);
      color:white;

      box-shadow:
      0 6px 18px rgba(239,68,68,.35);
    }

    .btn-cancel:hover{
      transform:translateY(-3px);
      box-shadow:
      0 10px 24px rgba(239,68,68,.45);
    }

    .btn-save{
      background:linear-gradient(135deg,#2563eb,#3b82f6);
      color:white;

      box-shadow:
      0 6px 18px rgba(37,99,235,.35);
    }

    .btn-save:hover{
      transform:translateY(-3px);
      box-shadow:
      0 10px 24px rgba(37,99,235,.45);
    }

    .btn-save:disabled{
      opacity:.5;
      cursor:not-allowed;
      transform:none;
      box-shadow:none;
    }

    /* RESPONSIVE */

    @media(max-width:768px){

      .form-container{
        padding:25px;
      }

      .header-text h1{
        font-size:30px;
      }

      .buttons{
        justify-content:center;
      }

      .btn-cancel,
      .btn-save,
      .btn-back{
        width:100%;
      }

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
