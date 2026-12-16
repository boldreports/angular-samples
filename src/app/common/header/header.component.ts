import { Component, Output, EventEmitter } from '@angular/core';
import { NavigationHelper } from '../navigation/navigation-helper';

@Component({
  selector: 'ej-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  // Declaring onHamBurgerClick Event to acheive sidebar toggling from the app component side.
  @Output() hamBurgerClick: EventEmitter<{}> = new EventEmitter();

  get aspNetUrl(): string { return NavigationHelper.getFrameworkHref(''); }
  get blazorUrl(): string { return NavigationHelper.getFrameworkHref('blazor'); }
  get reactUrl(): string { return NavigationHelper.getFrameworkHref('react'); }
  get javascriptUrl(): string { return NavigationHelper.getFrameworkHref('javascript'); }

  // This will be fired on clicking hamburger icon.
  public onClick(): void {
    // This will fire an event in app component.
    this.hamBurgerClick.emit();
  }
}
