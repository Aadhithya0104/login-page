import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  error: boolean = false;

  // NOTE: We'll create a new Audio instance inside the click handler so it is guaranteed to be created
  // within a user interaction. This avoids some browser autoplay restrictions.
  private readonly wrongSoundUrl = '/assets/fahhh.mp3';

  private createWrongAudio(): HTMLAudioElement {
    const audio = new Audio(this.wrongSoundUrl);
    audio.preload = 'auto';
    audio.volume = 1;
    audio.muted = false;

    audio.addEventListener('play', () => {
      console.debug('Wrong-password sound started playing');
    });

    audio.addEventListener('error', (event) => {
      console.warn('Wrong-password audio failed to load/play:', event);
    });

    return audio;
  }

  login() {
    // The valid credential combination is:
    //   Apple ID: admin@123
    //   Password: apple123
    if (this.username === 'admin@123' && this.password === 'apple123') {
      this.error = false;
      alert('Login Successful 🍎');
      return;
    }

    // wrong credentials
    this.error = true;

    // Create the audio in the click handler to ensure the browser treats this as user-initiated.
    const audio = this.createWrongAudio();
    audio.currentTime = 0;

    audio.play().catch((err) => {
      console.warn('Unable to play wrong-password sound:', err);
    });
  }

}