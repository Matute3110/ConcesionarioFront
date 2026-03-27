import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Inventario } from './pages/inventario/inventario';
import { Contacto } from './pages/contacto/contacto';
import { Cotizacion } from './pages/cotizacion/cotizacion';
import { Autodetalles } from './pages/autodetalles/autodetalles';
import { Destacados } from './pages/destacados/destacados';
import { Testimonio } from './pages/testimonio/testimonio';
import { Login } from './@core/auth/login/login';
import { Register } from './@core/auth/register/register';
import { Financiamiento } from './pages/financiamiento/financiamiento';


export const routes: Routes = [
    {
        path: '', 
        children : [
            { path: '',
             component: Home 
            },
            { path: 'inventario',
             component: Inventario 
            },
            { path: 'financiamiento',
             component: Financiamiento 
            },
            { path: 'contacto',
             component: Contacto 
            },
            { path: 'cotizacion',
             component: Cotizacion 
            },
            { path: 'autodetalles',
             component: Autodetalles 
            },
            { path: 'destacados',
             component: Destacados 
            },
            { path: 'testimonio',
             component: Testimonio 
            },
            { path: 'login',
             component: Login 
            },
            { path: 'register',
             component: Register 
            }

        ]
    }


];
