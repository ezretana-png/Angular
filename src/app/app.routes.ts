import { Routes } from '@angular/router';
import { Layout } from './components/layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './components/login/login';
import { Admin } from './components/admin/admin';
import { ControlFlow } from './components/control-flow/control-flow';
import { DataBinding } from './components/data-binding/data-binding';
import { AttDirective } from './components/att-directive/att-directive';
import { GetAPI } from './components/get-api/get-api';
import { User } from './components/user/user';
import { ReactiveUser } from './components/reactive-user/reactive-user';
import { PipeEx } from './components/pipe-ex/pipe-ex';
import { ResourceApi } from './components/resource-api/resource-api';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },

  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'admin',
        component: Admin,
      },

      {
        path: 'controlFlow',
        component: ControlFlow,
      },

      {
        path: 'dataBinding',
        component: DataBinding,
      },

      {
        path: 'attDirective',
        component: AttDirective,
      },
      {
        path: 'getAPI',
        component: GetAPI,
      },
      {
        path: 'User',
        component: User,
      },
      {
        path: 'ReactiveUser',
        component: ReactiveUser,
      },
      {
        path: 'pipeEx',
        component: PipeEx,
      },
      {
        path: 'resource',
        component: ResourceApi,
      },
    ],
  },
];
