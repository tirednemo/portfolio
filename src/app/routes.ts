import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DetailsComponent } from './details/details.component';

const routeConfig: Routes = [
    {
      path: '',
      component: HomeComponent,
      title: 'Me page'
    },
    {
      path: 'details/:id',
      component: DetailsComponent,
      title: 'Project details'
    }
  ];
  
  export default routeConfig;