# Online Shop

Webanwendung entwickelt mit Angular.
Die Anwendung bildet einen einfachen Online-Shop mit Produktübersicht, Warenkorb und Checkout-Prozess ab.

## Funktionen

* Anzeigen von Produktkategorien
* Anzeige von Produkten pro Kategorie
* Detailansicht für Produkte
* Hinzufügen von Produkten zum Warenkorb
* Mengenanpassung im Warenkorb
* Entfernen von Produkten aus dem Warenkorb
* Übersicht über Gesamtpreis und Anzahl der Artikel
* Checkout-Prozess mit Formularvalidierung
* Weiterleitung nach erfolgreicher Bestellung
* Schutz von Routen über Auth Guard (Demo-Login)

## Technologien

* Angular (v17+)
* TypeScript
* Angular Signals (State Management)
* Reactive Forms
* Angular Router
* Angular Material
* Standalone Components

## Beschreibung

Die Startseite zeigt verfügbare Produktkategorien.
Nach Auswahl einer Kategorie werden die entsprechenden Produkte angezeigt.

Über die Produktliste gelangt man zur Detailansicht, in der Produkte zum Warenkorb hinzugefügt werden können.
Der Warenkorb ermöglicht das Anpassen der Mengen sowie das Entfernen einzelner Produkte.

Im Checkout-Prozess werden die eingegebenen Daten validiert, bevor die Bestellung abgeschlossen wird.
Nach erfolgreichem Abschluss erfolgt eine Weiterleitung auf eine Bestätigungsseite.

Bestimmte Routen sind durch einen Auth Guard geschützt und erfordern einen Login (Demo-Implementierung ohne Backend).

Der Warenkorb-State wird über einen signal-basierten Store verwaltet, während die übrige Logik in Services gekapselt ist.

## Datenquelle

Die Produktdaten werden über die öffentliche Demo-API von DummyJSON geladen:  
https://dummyjson.com/

## Hinweis

Die Authentifizierung ist als Demo implementiert und dient ausschließlich zur Darstellung geschützter Routen.
Es erfolgt keine echte Backend-Validierung oder sichere Session-Verwaltung.

## Projektstruktur

```text
src/app/
  pages/                   Seiten (Home, Product List, Detail, Cart, Checkout, Auth)
  components/              Wiederverwendbare UI-Komponenten
  services/                Services für Datenzugriff und Logik
  models/                  Datenmodelle
  guards/                  Route Guards
  pipes/                   Custom Pipes
  app.routes.ts            Routing-Konfiguration
  app.config.ts            App-Konfiguration
```

## Screenshots

<p align="center">
  <img src="screenshots/home.png" height="300"/>
  <img src="screenshots/category.png" height="300"/>
  <img src="screenshots/detail.png" height="300"/>
  <img src="screenshots/cart.png" height="300"/>
  <img src="screenshots/checkout.png" height="300"/>
  <img src="screenshots/order-success.png" height="300"/>
</p>

## Voraussetzungen

* Node.js
* Angular CLI

## Installation und Start

```bash
npm install
ng serve
```

Die Anwendung ist anschließend unter `http://localhost:4200/` erreichbar.
