import { Routes } from '@angular/router';
import { Index } from './pages/index/index';
import { TermsOfService } from './pages/terms-of-service/terms-of-service';
import { PrivacyPolicy } from './pages/privacy-policy/privacy-policy';

export const routes: Routes = [
    { path: '', component: Index },
    { path: 'terms', component: TermsOfService },
    { path: 'privacy', component: PrivacyPolicy },
    { path: '**', redirectTo: '' }
];
