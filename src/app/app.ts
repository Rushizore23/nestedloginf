import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
// import { Auth } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , CommonModule ],
  // providers:[
  //   Auth
  // ],
  styleUrls: ['./app.css'],
  templateUrl: './app.html',    
})


export class App {
 title = 'chw-login-app';

}

