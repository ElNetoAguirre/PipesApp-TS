import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from "@angular/common";
import { Component, effect, inject, LOCALE_ID, signal } from "@angular/core";
import { AvailableLocale, LocaleService } from "../../services/locale.services";

@Component({
  selector: "basic-page",
  standalone: true,
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe],
  templateUrl: "./basic-page.component.html",
})

export default class BasicPageComponent {
  localeService = inject(LocaleService);
  currentLocale = signal(inject(LOCALE_ID));

  nameLower = signal("ernesto");
  nameUpper = signal("ERNESTO");
  fullName = signal("eRnEsTo AgUiRrE");

  customDate = signal(new Date());

  tickingDateEffect = effect((onCleanup) => {
    const interval = setInterval(() => {
      this.customDate.set(new Date())
    }, 1000);

    onCleanup(() => {
      clearInterval(interval)
    });
  });

  chageLocale(locale: AvailableLocale) {
    this.localeService.changeLocale(locale)
  }
}
