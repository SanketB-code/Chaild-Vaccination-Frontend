import { Routes } from '@angular/router';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';
import { LoginComponent } from './components/user/login/login.component';
import { RegistrationComponent } from './components/user/registration/registration.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { HospitalComponent } from './components/admin/hospital/hospital.component';
import { ParentsComponent } from './components/admin/parents/parents.component';
import { ParentLayoutComponent } from './layouts/parent-layout/parent-layout.component';
import { HomeComponent as ParentHomeComponent } from './components/parent/home/home.component';
import { ChildrenComponent } from './components/parent/children/children.component';
import { VaccinationComponent } from './components/parent/vaccination/vaccination.component';
import { HospitalLayoutComponent } from './layouts/hospital-layout/hospital-layout.component';
import { HomeComponent as HospitalHomeComponent } from './components/hospital/home/home.component';
import { VaccinesComponent } from './components/hospital/vaccines/vaccines.component';
import { AppointmentsComponent } from './components/hospital/appointments/appointments.component';

const routes: Routes = [

  // ================= USER (PUBLIC) =================
  {
    path: '',
    component: UserLayoutComponent,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegistrationComponent }
    ]
  },

  // ================= ADMIN =================
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'hospitals', component: HospitalComponent },
      { path: 'parents', component: ParentsComponent }
    ]
  },

  // ================= PARENT =================
  {
    path: 'parent',
    component: ParentLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: ParentHomeComponent },
      { path: 'children', component: ChildrenComponent },
      { path: 'vaccination', component: VaccinationComponent }
    ]
  },

  // ================= HOSPITAL =================
  {
    path: 'hospital',
    component: HospitalLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: HospitalHomeComponent },
      { path: 'vaccines', component: VaccinesComponent },
      { path: 'appointments', component: AppointmentsComponent }
    ]
  },

  // ================= FALLBACK =================
  { path: '**', redirectTo: '' }

];