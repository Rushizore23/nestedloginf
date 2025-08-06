import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {


  userObj: any = {
    nid: '',
    password: '',
  }

  userLogin: any = {
    nid: '',
    password: '',
  }

    onLogin() {
      if (!this.userLogin.nid || !this.userLogin.password) {
        alert('Please enter both NID and Password.');
        return;
      }

      const localArray = JSON.parse(localStorage.getItem("angular18Local") || "[]");
      localArray.push(this.userLogin);
      localStorage.setItem("angular18Local", JSON.stringify(localArray));

      localStorage.setItem("currentUser", JSON.stringify(this.userLogin));
      console.log("local storage=========>>>>" + localStorage.getItem("currentUser"));

      // Navigate to dashboard
      window.location.href = '/dashboard'; // or use Angular Router
    }


}
