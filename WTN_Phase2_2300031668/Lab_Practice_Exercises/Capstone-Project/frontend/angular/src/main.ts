import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideAnimations} from '@angular/platform-browser/animations';
import {AppComponent,routes} from './app/app.component';
bootstrapApplication(AppComponent,{providers:[provideRouter(routes),provideHttpClient(),provideAnimations()]}).catch(console.error);
