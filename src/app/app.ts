import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import {fields, stdFields} from "./formConfig"
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ButtonModule, DialogModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isFormOpen:boolean=false;
  stdForm!:FormGroup;
  field?:fields[];
  data:any
  ngOnInit(){
    this.field = stdFields
    const group:any={};
    this.field.forEach((item) => {
      group[item.name] = new FormControl('',item.required ? Validators.required:null)
    })
    this.stdForm = new FormGroup(group)
    this.data = JSON.parse(localStorage.getItem('students') || '[]');    
  }
  stdSubmit(form:any){
    if (form.invalid) {
      return
    }
    console.log(form.value)
    const list = JSON.parse(localStorage.getItem('students') || '[]');
    list.push(form.value); 
    localStorage.setItem('students', JSON.stringify(list));
    this.data = list; 
    this.stdForm.reset()
  }
  deleteStd(str:string){
    const list = JSON.parse(localStorage.getItem('students') || '[]');
    const filtered = list.filter((s: any) => s.phone !== str);
    localStorage.setItem('students', JSON.stringify(filtered));
    this.data = filtered
  }
  protected readonly title = signal('dynamic-form');
}
