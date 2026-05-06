import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';

import { CssHighLighterDirective } from './shared/directives/csshighlighter';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent,
    CssHighLighterDirective,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }