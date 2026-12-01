# 📱 MediRDV - Application Mobile

Application mobile de gestion de rendez-vous médicaux développée avec **React Native CLI**. Elle permet aux patients de rechercher des médecins, de prendre des rendez-vous, de gérer leur profil et de recevoir des rappels.

## 👥 Auteurs

**Groupe Kane-Ba** : Aboubakry Kane & Dieynaba Ba

*Projet réalisé dans le cadre du cours de Développement Mobile à l'EC2LT (École Centrale des Logiciels Libres et de Télécommunications).*

## 🛠️ Stack technique

| Technologie | Description |
|---|---|
| React Native v0.88.1 (CLI) | Framework de développement mobile |
| Node.js v24.22.3 | Environnement d'exécution JavaScript |
| React Navigation | Navigation Stack et Bottom Tabs |
| Axios v1.13.1 | Communication avec l'API REST |
| AsyncStorage v2.2.0 | Stockage local des données |
| React Native Vector Icons v10.3.0 | Bibliothèque d'icônes (MaterialCommunityIcons) |
| DateTimePicker v8.4.5 | Sélection native de dates et d'heures |
| Notifee v9.1.8 | Gestion des notifications locales |
| React Native Image Picker v8.2.0 | Sélection d'images depuis la galerie |
| React Native Animatable v1.4.0 | Gestion des animations |

## ✨ Fonctionnalités de l'application

### 🌍 1. Espace public (sans connexion)

- **Accueil** : Écran moderne avec barre de recherche, spécialités populaires et affichage du prochain rendez-vous lorsque l'utilisateur est connecté.
- **Recherche** : Recherche de médecins par nom ou par spécialité.
- **Filtrage** : Sélection d'une spécialité pour afficher les médecins correspondants.
- **Détails du médecin** : Consultation d'une fiche détaillée contenant l'adresse, la spécialité et un bouton permettant de prendre rendez-vous.

### 🔒 2. Espace privé (après connexion)

- **Prise de rendez-vous** : Choix du type de consultation et sélection de la date et de l'heure à l'aide de sélecteurs natifs.
- **Mes rendez-vous** : Consultation des rendez-vous à venir, avec possibilité de modification et d'annulation.
- **Historique** : Consultation des rendez-vous passés et annulés.
- **Gestion du profil** : Modification du nom, ajout ou suppression d'une photo de profil depuis la galerie.
- **Déconnexion** : Possibilité de se déconnecter de son compte.
- **Notifications** : Programmation de rappels locaux avant les rendez-vous.

## ⚙️ Installation et lancement

### 1. Prérequis

Avant de commencer, assurez-vous d'avoir installé les outils suivants :

- [Node.js v24+](https://nodejs.org/)
- [Android Studio](https://developer.android.com/studio) (pour l'émulateur Android ou un téléphone réel).
- **Java JDK 17**.
- Un backend `rendezvous-api` fonctionnel et en cours d'exécution sur le port `5000`.
- [Git](https://git-scm.com/).

### 2. Cloner le projet

```bash
git clone https://github.com/Aboubakry-git/medi-rdv-mobile.git
cd RendezVousApp
```

### 3. Installer les dépendances

À la racine du projet, exécutez :

```bash
npm install
```

### 4. Configurer l'API

Ouvrez le fichier `src/api/config.js` et configurez l'URL de l'API selon votre environnement d'exécution.

**Cas 1 : Téléphone physique connecté au même réseau Wi-Fi que le PC**

Remplacez l'adresse IP par celle de votre ordinateur :

```javascript
const API_URL = 'http://192.168.1.50:5000/api';
```

**Cas 2 : Émulateur Android**

Si le backend fonctionne sur le même ordinateur que l'émulateur Android, utilisez :

```javascript
const API_URL = 'http://10.0.2.2:5000/api';
```

> **Remarque :** `10.0.2.2` est l'adresse spéciale permettant à l'émulateur Android d'accéder à `localhost` de la machine hôte.

### 5. Lancer l'application

Démarrez votre émulateur Android ou connectez votre téléphone, puis exécutez :

```bash
npm run android
```

L'application sera compilée et installée sur l'appareil Android connecté.

## 📦 Génération de l'APK (Release)

Pour générer une version APK de l'application destinée à l'installation sur un appareil Android :

### 1. Accéder au dossier Android

```bash
cd android
```

### 2. Générer l'APK

```bash
./gradlew assembleRelease
```

### 3. Récupérer l'APK

Une fois la compilation terminée, le fichier APK sera disponible à l'emplacement suivant :

```text
android/app/build/outputs/apk/release/app-release.apk
```

Vous pourrez ensuite transférer ce fichier sur un appareil Android pour installer l'application.

## 🔗 Communication avec le backend

L'application mobile communique avec l'API REST `rendezvous-api` développée avec Node.js, Express et PostgreSQL.

Les échanges permettent notamment :

- L'inscription et la connexion des utilisateurs.
- La consultation des médecins disponibles.
- La création et la gestion des rendez-vous.
- La modification des informations du profil.
- Le téléchargement des photos de profil.

## 📌 Informations complémentaires

Ce projet a été réalisé dans le cadre du cours de Développement Mobile à l'EC2LT.

**Groupe Kane-Ba**  
Aboubakry Kane & Dieynaba Ba
