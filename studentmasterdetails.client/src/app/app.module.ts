import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ViewStudentsComponent } from './Components/view-students/view-students.component';
import { AddStudentsComponent } from './Components/add-students/add-students.component';
import { EditStudentsComponent } from './Components/edit-students/edit-students.component';
import { NavComponent } from './Components/nav/nav.component';
import { HomeComponent } from './Components/home/home.component';

@NgModule({
  declarations: [
    AppComponent,
    //ViewStudentsComponent,
    //AddStudentsComponent,
    //EditStudentsComponent,
    NavComponent,
    //HomeComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    ViewStudentsComponent,
    AddStudentsComponent,
    EditStudentsComponent,
    HomeComponent,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
