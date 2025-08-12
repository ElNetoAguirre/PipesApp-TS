import { Component, signal } from "@angular/core";
import { ToggleCasePipe } from "../../pipes/toggle-case.pipe";
import { CanFlyPipe } from "../../pipes/can-fly.pipe";
import { HeroColorPipe } from "../../pipes/hero-color.pipe";
import { TitleCasePipe } from "@angular/common";
import { HeroTextColorPipe } from "../../pipes/hero-text-color.pipe";
import { HeroCreatorPipe } from "../../pipes/hero-creator.pipe";
import { HeroSortByPipe } from "../../pipes/hero-sort-by.pipe";
import { heroes } from "../../data/heroes.data";
import { HeroFilterPipe } from "../../pipes/hero-filter.pipe";
import { Hero } from "../../interfaces/hero.interface";

@Component({
  selector: "custom-page",
  standalone: true,
  imports: [ToggleCasePipe, CanFlyPipe, HeroColorPipe, TitleCasePipe, HeroTextColorPipe, HeroCreatorPipe, HeroSortByPipe, HeroFilterPipe],
  templateUrl: "./custom-page.component.html",
})

export default class CustomPageComponent {
  name = signal("Ernesto Aguirre");
  upperCase = signal(true);
  heroes = signal(heroes);
  sortBy = signal<keyof Hero | null>(null);
  searchQuery = signal("");

  toggleUpperCase() {
    this.upperCase.set(!this.upperCase());
  }
}
