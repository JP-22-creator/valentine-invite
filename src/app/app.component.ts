import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'valentine';

  yesScale = 1;
  showFunny = false;
  dontWantClicks = 0;
  funnyTitle = 'Funny vibes only 😂';

  gifs = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTkxbDh6amYwd214b3hjYzIyZWI3azJqM29pYXVmdnU0anNjeHc1ZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/LBb735fuQwRKAVzN23/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MWE4M3l6amwwdmI4eXZnYnkzdHF6bnlydzdnNzl6MGZkdWNiNDVzNCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/g7iZYJyKUxT0KjwAmo/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MWE4M3l6amwwdmI4eXZnYnkzdHF6bnlydzdnNzl6MGZkdWNiNDVzNCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/uwxi8XqnwmEl8Tov2W/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmc0aGc1aTRhZnU5ZXdiYWN4aTVrZmI2Y2kxZDltZ3ZocjJuaXR2ciZlcD12MV9naWZzX3NlYXJjaCZjdD1n/nFIrEto4o2MnMBMsjd/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdGQweTM0cTc3ZWQ1aWRrODdvdjg0ZXY5YXp0cmhjZDl4N2hjMXJqZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/qUhwlBrHi1of6/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cXhlaWt2MWdtcXVzd3lzcGMzM2Y0cmVqbzJzaWtjeXgzNmhjZzJ6dyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/UT8MQKVHr9EWN6Mg2X/giphy.gif"
  ]

  onNoClick(): void {
    this.yesScale = Math.min(this.yesScale + 0.2, 2000);
  }

  onYesClick(): void {
    this.showFunny = true;
  }

  onDontWantClick(): void {
    this.dontWantClicks += 1;
    this.funnyTitle = this.buildSureText(this.dontWantClicks);
  }

  private buildSureText(clicks: number): string {
    if (clicks <= 0) {
      return 'Funny vibes only 😂';
    }
    if (clicks === 1) {
      return 'Are you sure?';
    }

    const sure = Array.from({ length: clicks }, () => 'sure').join(' ');
    return `Are you ${sure}?`;
  }
}
