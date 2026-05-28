import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nabvar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nabvar.html',
  styles: [`
    :host {
      display: block;
    }

    .navbar {
      width: 100%;
      background: linear-gradient(135deg, #2563eb, #1e40af);
      padding: 14px 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .logo {
      color: white;
      font-size: 24px;
      font-weight: bold;
      letter-spacing: 1px;
    }

    .nav-links {
      display: flex;
      gap: 25px;
      align-items: center;
    }

    .nav-links a {
      text-decoration: none;
      color: white;
      font-size: 16px;
      font-weight: 500;
      transition: 0.3s ease;
      position: relative;
    }

    .nav-links a::after {
      content: '';
      position: absolute;
      width: 0%;
      height: 2px;
      left: 0;
      bottom: -5px;
      background: white;
      transition: 0.3s;
    }

    .nav-links a:hover::after {
      width: 100%;
    }

    .nav-links a:hover {
      opacity: 0.9;
    }

    .btn-login {
      background: white;
      color: #1e40af !important;
      padding: 10px 18px;
      border-radius: 10px;
      font-weight: bold;
      transition: 0.3s;
    }

    .btn-login:hover {
      background: #dbeafe;
      transform: translateY(-2px);
    }

    @media (max-width: 768px) {
      .navbar {
        flex-direction: column;
        gap: 15px;
      }

      .nav-links {
        flex-wrap: wrap;
        justify-content: center;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Nabvar {

}
