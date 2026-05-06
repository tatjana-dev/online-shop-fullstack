# Online Shop Fullstack

Fullstack-Webanwendung mit Angular und Spring Boot.  
Die Anwendung bildet einen Online-Shop mit Produktkatalog, Warenkorb, Checkout-Prozess, Benutzerkonto und Bestellübersicht ab.

## Funktionen

- Benutzerregistrierung und Login
- Authentifizierung über JWT
- Geschützte Routen mit Auth Guard
- Anzeigen von Produktkategorien
- Anzeige von Produkten pro Kategorie
- Produktdetailseite mit Bildern, Preis, Bewertung und Metadaten
- Warenkorb mit Mengenanpassung und Entfernen von Produkten
- Checkout-Prozess mit Formularvalidierung
- Erstellung von Bestellungen über REST API
- Speicherung von Bestellungen mit Order Items, Versandadresse und Zahlungsart
- Bestellübersicht für eingeloggte Benutzer:innen
- Responsive Navigation mit Account-Menü

## Technologien

### Frontend

- Angular (v17+)
- TypeScript
- Angular Signals für Frontend State Management
- Reactive Forms
- Angular Router
- Angular Material
- Standalone Components
- RxJS

### Backend

- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Bean Validation
- PostgreSQL
- JWT Authentication
- Gradle

### Infrastruktur

- Docker / Docker Compose für PostgreSQL

## Architektur und Konzepte

- Trennung von Frontend und Backend über eine REST API
- Layered Backend Architecture mit Controller, Service, Repository, DTOs und Entities
- JWT-basierte Authentifizierung mit Spring Security
- Geschützte Frontend-Routen über Angular Auth Guard
- HTTP Interceptor im Frontend zur automatischen Übergabe des JWT
- Signal-basiertes State Management für Warenkorb und Benutzerdaten
- Formularvalidierung im Frontend mit Reactive Forms
- Serverseitige Validierung von Request-Daten mit Bean Validation
- Einheitliche Fehlerbehandlung über einen globalen Exception Handler
- Persistenz mit Spring Data JPA, Hibernate und PostgreSQL
- Modellierung von Beziehungen zwischen User, Order, OrderItem und Product
- Speicherung von OrderItem-Snapshot-Daten wie Produktname, Stückpreis und Thumbnail
- Transaktionale Erstellung von Bestellungen inklusive Order Items
- PostgreSQL-Datenbank über Docker Compose
- Initiales Seeding von Produktdaten aus DummyJSON

## Beschreibung

Die Startseite zeigt verfügbare Produktkategorien.  
Nach Auswahl einer Kategorie werden die zugehörigen Produkte angezeigt.

Produkte können über die Detailansicht in den Warenkorb gelegt werden.  
Der Warenkorb-State und Benutzerdaten werden über signal-basierte Stores verwaltet.  
API-Zugriffe und fachliche Logik sind in Services gekapselt.

Bestimmte Routen wie Checkout und My Orders sind durch einen Auth Guard geschützt und erfordern einen Login.
Die Authentifizierung erfolgt über JWT. Das Frontend speichert den Token im Local Storage und sendet ihn über einen HTTP Interceptor bei geschützten Requests mit.

Beim Absenden einer Bestellung sendet das Frontend die Warenkorbpositionen, Versandadresse und Zahlungsart an das Backend.

Im Backend werden Requests über DTOs entgegengenommen und validiert. Das Backend lädt Produktdaten aus der Datenbank, berechnet Preise serverseitig und speichert die Bestellung inklusive Order Items.  
Order Items enthalten Snapshot-Daten wie Produktname, Stückpreis und Thumbnail, damit Bestellungen auch später nachvollziehbar bleiben.

Über die Seite „My Orders“ können eingeloggte Benutzer:innen ihre bisherigen Bestellungen einsehen.

## Datenquelle

Die Produktdaten werden beim Start des Backends aus der öffentlichen DummyJSON API geladen und in der lokalen PostgreSQL-Datenbank gespeichert.

```text
https://dummyjson.com/
```

## Projektstruktur

```text
online-shop-fullstack/
  docker-compose.yml

  frontend/
    src/app/
      pages/                 Seiten (Home, Product List, Detail, Cart, Checkout, Orders, Auth)
      components/            Wiederverwendbare UI-Komponenten
      services/              API-Zugriff und State-Logik
      models/                Frontend-Modelle, Request- und Response-Typen
      guards/                Route Guards
      interceptors/          HTTP Interceptor für JWT
      pipes/                 Custom Pipes
      app.routes.ts          Routing-Konfiguration
      app.config.ts          App-Konfiguration

  backend/
    src/main/java/com/example/backend/
      auth/                  Registrierung, Login und JWT
      config/                Security- und CORS-Konfiguration
      product/               Produktlogik, Seeder, DTOs und Repository
      order/                 Bestellungen, Order Items, DTOs und Repository
      user/                  Benutzerverwaltung
      common/                Globale Exceptions und Error Responses
```

## Screenshots

<p align="center">
  <img src="frontend/screenshots/home.png" height="300"/>
  <img src="frontend/screenshots/category.png" height="300"/>
  <img src="frontend/screenshots/detail.png" height="300"/>
  <img src="frontend/screenshots/cart.png" height="300"/>
  <img src="frontend/screenshots/checkout.png" height="300"/>
  <img src="frontend/screenshots/order-success.png" height="300"/>
  <img src="frontend/screenshots/my-orders.png" height="300"/>
</p>

## Voraussetzungen

- Node.js
- Angular CLI
- Java 21
- Docker
- Gradle Wrapper ist im Backend enthalten

## Installation und Start

### 1. PostgreSQL starten

Im Projektverzeichnis:

```bash
docker compose up -d
```

Die Datenbank läuft anschließend unter:

```text
localhost:5432
```

Datenbankdaten:

```text
POSTGRES_DB=onlineshop
POSTGRES_USER=shop_user
POSTGRES_PASSWORD=shop_password
```

### 2. Backend starten

```bash
cd backend
./gradlew bootRun
```

Das Backend läuft unter:

```text
http://localhost:8080
```

Beim ersten Start werden Produktdaten aus DummyJSON geladen und in der Datenbank gespeichert.

### 3. Frontend starten

```bash
cd frontend
npm install
npm start
```

Das Frontend läuft unter:

```text
http://localhost:4200
```

## Environment Variables

Optional:

```bash
JWT_SECRET=your-secure-secret
```

Für die lokale Entwicklung ist ein Development-Fallback konfiguriert.  
Eine Beispielkonfiguration befindet sich in `backend/.env.example`.


## Authentifizierung

Die Anwendung verwendet JWT-basierte Authentifizierung.  
Nach dem Login speichert das Frontend den Token im Local Storage und sendet ihn über einen HTTP Interceptor bei geschützten Requests mit.

Geschützte Bereiche:

- Checkout
- My Orders
- Aktueller Benutzer über `/api/auth/me`
- Bestellungen über `/api/orders`

## API Endpoints

### Auth

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Products

```text
GET /api/products
GET /api/products/categories
GET /api/products/{id}
GET /api/products/category/{slug}
```

### Orders

```text
POST /api/orders
GET  /api/orders/my
```

## Beispiel: Bestellung erstellen

```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 2
    }
  ],
  "shippingAddress": {
    "shippingStreet": "Musterstraße 1",
    "shippingCity": "Wien",
    "shippingZipCode": "1010",
    "shippingCountry": "Austria"
  },
  "paymentMethod": "creditCard"
}
```

## Fehlerbehandlung

Das Backend verwendet eine einheitliche Fehlerstruktur:

```json
{
  "status": 400,
  "message": "Validation Failed",
  "errors": [
    "Payment method is required"
  ]
}
```

Validierungsfehler und fachliche Fehler werden über einen globalen Exception Handler verarbeitet.

## Hinweise

- Die Anwendung ist als Lern- und Portfolio-Projekt umgesetzt.
- Das Projekt begann ursprünglich als frontendbasierte Angular-Anwendung mit DummyJSON als externer API.
- Mit Einführung des Spring-Boot-Backends wurden Produktdaten in eine eigene PostgreSQL-Datenbank migriert.
- Die Datenbank wird über Docker Compose bereitgestellt.
- Das Frontend und Backend werden lokal separat gestartet.