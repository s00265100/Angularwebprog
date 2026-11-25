import { Component,inject,signal,input,OnInit } from '@angular/core';
import { FormBuilder,ReactiveFormsModule,Validators } from '@angular/forms';
import { Router,RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { notBlank } from '../../../../shared/validators/not-blank.validator';
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule, MatProgressBarModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {
saving=signal(false);
saveError=signal<string|null>(null);

private fb =inject (FormBuilder);
private router= inject (Router);
private snackBar=inject(MatSnackBar);

readonly id=input<string>();
readonly currentYear=new Date().getFullYear;




}
Register  =  ({
    fname:['',[Validators.required,Validators.minLength(3),Validators.max(10),notBlank]],
    sname:['',[Validators.required,Validators.minLength(3),Validators.max(10),notBlank]],
    make: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30), notBlank]],
    model: ['', [Validators.required, Validators.maxLength(30), notBlank]],
    year: this.fb.control<number | null>(null, [Validators.min(1950), Validators.max(this.currentYear + 1)])
  });

  