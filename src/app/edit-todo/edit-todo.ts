import {Component, inject, OnInit} from '@angular/core';
import {Todo} from '../shared/todo';
import {ActivatedRoute} from '@angular/router';
import {BackendService} from '../shared/backend.service';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-todo',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-todo.html',
  styleUrl: './edit-todo.css',
})
export class EditTodo implements OnInit {

  private route = inject(ActivatedRoute);
  private bs = inject(BackendService);
  categories: string[] = [];
  private router = inject(Router);


  todo?: Todo;      //legt komponente namens ttodo fest durch modell Todo

  form = new FormGroup({
    titleControl: new FormControl<string>(''),
    categoryControl: new FormControl<string>(''),
    dueDateControl: new FormControl<string>(''),
    statusControl: new FormControl<string>(''),
  });

  //Get one Todo per id
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');   // liest den Wert :id aus der aktuellen URL

    if (id) {
      this.bs.getOne(id).then(
        todo => {
          this.todo = todo;

          this.form.patchValue({    //patchValue setzt die Werte die vom Backend kommen in die felder des formulars
            titleControl: todo.title,
            categoryControl: todo.category,
            dueDateControl: todo.dueDate?.substring(0, 10) || '',
            statusControl: todo.status,
          });
          this.bs.getCategories().then(   //Laden aller categorien für Dropdpwn
            categories => this.categories = categories
          );
        });
    }
  }

  // Update Todo
  update(): void {
    const values = this.form.value;   //liest die akktuellen werte vom formular und speichert sie in 'values'

    if (this.todo) {
      this.todo.title = values.titleControl || '';
      this.todo.category = values.categoryControl || '';
      this.todo.dueDate = values.dueDateControl || '';
      this.todo.status = values.statusControl || '';

      this.bs.update(this.todo._id, this.todo)
        .then(() => this.router.navigate(['/todos']));
    }
  }


}
