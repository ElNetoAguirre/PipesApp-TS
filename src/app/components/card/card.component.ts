import { Component, input } from "@angular/core";

@Component({
  selector: "card",
  standalone: true,
  imports: [],
  templateUrl: "./card.component.html",
})

export class CardComponent {
  title = input.required();
}
