import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Angular';

  // Stores message from input field
  message: string = '';

  // Default display message
  displayMessage: string = 'Hello World!';

  // Function to update display message
  updateMessage(): void {
    this.displayMessage = this.message;
  }
}
