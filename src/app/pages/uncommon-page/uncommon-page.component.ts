import { Component, signal } from "@angular/core";
import { CardComponent } from "../../components/card/card.component";
import { AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from "@angular/common";
import { interval, tap } from "rxjs";

const client1 = {
  name: "Ernesto",
  gender: "male",
  age: 47,
  address: "Nuevo León, México",
}

const client2 = {
  name: "Virginia",
  gender: "female",
  age: 46,
  address: "Nuevo León, México",
}

@Component({
  selector: "uncommon-page",
  standalone: true,
  imports: [CardComponent, I18nSelectPipe, I18nPluralPipe, SlicePipe, JsonPipe, UpperCasePipe, KeyValuePipe, TitleCasePipe, AsyncPipe],
  templateUrl: "./uncommon-page.component.html",
})

export default class UncommonPageComponent {
  // i18n Select
  client = signal(client1);

  invitationMap = {
    male: "invitarlo",
    female: "invitarla",
  };

  changeCliente() {
    if (this.client() === client1) {
      this.client.set(client2)
      return;
    };

    this.client.set(client1);
  }

  // i18n Plural
  clientesMap = signal({
    "=0": "no tenemos ningún cliente esperando",
    "=1": "tenemos # cliente esperando",
    "=2": "tenemos # clientes esperando",
    other: "tenemos # clientes esperando",
  });

  clients = signal([
    "Maria",
    "Carlos",
    "Pedro",
    "Melissa",
    "Natalia",
    "Andrea",
    "Javier",
    "Juan",
    "Raúl",
    "Claudia",
  ]);

  deleteCliente() {
    this.clients.update(prev => prev.slice(1));
  };

  // KeyValue Pipe
  profile = {
    mame: "Ernesto",
    age: 47,
    address: "Nuevo León, México",
  };

  // Async Pipe
  promiseValue: Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("Error en la promesa!!!")
      // resolve("Tenemos datos en la promesa!!!");
      console.log("Promesa resuelta");
    }, 3500);
  });

  // Async Pipe con Observables
  myObservableTimer = interval(2000).pipe(
    tap((value) => console.log("tap: ", value))
  );
}
