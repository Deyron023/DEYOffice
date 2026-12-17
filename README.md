[![DEYOffice pour Windows, l’accueil avec les applications, les modèles et les fichiers récents](Apercu.png)](https://deyron023.github.io/DEYOffice/)

# DEYOffice

**Créez un budget à partir d’un modèle et convertissez plusieurs documents en PDF en une seule fois.** DEYOffice réunit les six éditeurs de [LibreOffice](https://fr.libreoffice.org/download/) et un convertisseur dans un accueil en français. Épinglez votre budget pour le retrouver dès l’ouverture.

**[Télécharger DEYOffice pour Windows](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-Setup.exe)** · **[Télécharger pour Linux](https://deyron023.github.io/DEYOffice/?os=linux)** · [Notes de version](https://github.com/Deyron023/DEYOffice/releases/tag/v1.5.0) · [Empreintes SHA-256](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/SHA256SUMS.txt)

Windows et Linux · Gratuit · Sans inscription · LibreOffice requis

## Les nouveautés de DEYOffice 1.5.0

**Installer les thèmes dans votre LibreOffice habituel.** Sous Windows, ouvrez **Paramètres → Ajouter les thèmes**. Sous Linux, ouvrez **Réglages → Ajouter les deux thèmes à mon LibreOffice habituel**. Confirmez dans le gestionnaire d’extensions de LibreOffice. Dans **Outils → Options → LibreOffice → Apparence**, choisissez **DEYOffice Menthe** ou **DEYOffice Lilas**. Les couleurs du bureau peuvent varier. Les thèmes complets demandent LibreOffice 25.2 ou ultérieur.

**Mettre à jour DEYOffice.** Avec une ancienne version, téléchargez la 1.5.0 une première fois et fermez vos applications avant de l’installer. À partir de la 1.5.0, utilisez **Rechercher une mise à jour** dans ces mêmes réglages. La vérification se fait à votre demande. Pour un module Windows installé seul, cherchez par exemple **Paramètres DEYOffice Writer** dans le menu Démarrer.

| Paramètres Windows | Réglages Linux |
| :--- | :--- |
| [![Installer les thèmes et vérifier les mises à jour sous Windows](docs/Parametres-Windows.png)](docs/Parametres-Windows.png) | [![Réglages du lanceur sous Debian](docs/Reglages-Linux.png)](docs/Reglages-Linux.png) |

## Installer DEYOffice sous Linux

- **[Version portable ZIP](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-1.5.0-Linux.zip)** — extrayez le ZIP et lancez `java -jar DEYOffice.jar` depuis le dossier extrait. Il faut Java graphique 11 ou plus récent et les modules LibreOffice que vous souhaitez utiliser. Pour actualiser vos raccourcis 1.4, choisissez à nouveau **Réglages → Installer des raccourcis** depuis cette nouvelle copie.
- **[Paquet Debian, Ubuntu et Mint](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-1.5.0-Linux.deb)** — ouvrez le DEB dans la logithèque. Une confirmation du système peut être nécessaire.
- [Guide Linux](docs/Guide-Linux.txt) · [Extensions de couleur sans lanceur](https://deyron023.github.io/DEYOffice/?os=linux#themes)

[![Accueil de DEYOffice sous Linux](docs/Linux.png)](docs/Linux.png)

## Installer DEYOffice sous Windows

L’installateur vous guide pour ajouter LibreOffice si nécessaire. Les exécutables DEYOffice ne sont pas signés individuellement. Windows peut afficher un avertissement.

1. **Ouvrez l’installateur.** Lancez [DEYOffice-Setup.exe](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-Setup.exe) ou l’un des sept installateurs individuels. Si LibreOffice est détecté, passez à l’étape 3.
2. **Ajoutez LibreOffice si nécessaire.** Sur Windows x64 ou ARM64, cliquez sur **Télécharger LibreOffice**. L’installateur récupère le fichier officiel et vérifie son empreinte SHA-256. Cliquez ensuite sur **Installer LibreOffice** et suivez l’assistant Windows.
3. **Choisissez vos applications.** Une fois LibreOffice détecté, sélectionnez vos outils. Dans l’installateur général, l’option **Accueil complet** les réunit dans une seule fenêtre. Cliquez sur **Installer**, puis ouvrez votre application depuis le menu Démarrer.

Si LibreOffice est déjà installé ailleurs, utilisez **Localiser** pour sélectionner `soffice.exe` dans son dossier `program`. Vous pouvez aussi [télécharger LibreOffice pour Windows](https://fr.libreoffice.org/download/) sur le site officiel, l’installer et cliquer sur **Vérifier à nouveau** dans DEYOffice.

| Si LibreOffice est absent | Choix des applications |
| :--- | :--- |
| [![Télécharger ou localiser LibreOffice](docs/Prerequis.png)](docs/Prerequis.png) | [![Choix de Writer, Calc et Impress dans l’installateur général](docs/Installation.png)](docs/Installation.png) |

## Convertir trois documents en PDF

Déposez un compte rendu, un budget et une présentation dans le convertisseur. Choisissez **PDF**, sélectionnez le dossier de sortie et cliquez sur **Convertir**.

[![Trois documents Writer, Calc et Impress prêts à être convertis en PDF](Convertisseur.png)](Convertisseur.png)

Le traitement se fait sur l’ordinateur. Les originaux sont conservés. Si un nom de sortie existe déjà, DEYOffice ajoute un numéro. Vérifiez la mise en page des documents complexes après conversion.

## Découvrez l’interface

| Votre espace de travail | Les modèles prêts à remplir |
| :--- | :--- |
| [![Accueil de DEYOffice avec un budget épinglé et trois documents récents](Accueil.png)](Accueil.png) | [![Modèles de compte rendu, de budget et de présentation](Modeles.png)](Modeles.png) |
| Retrouvez vos fichiers récents et ouvrez l’un des six éditeurs. | Créez une copie du modèle choisi et conservez l’original. |

*Cliquez sur une capture pour l’agrandir. Les documents présentés sont des exemples.*

## Autres téléchargements

- [Version portable](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice.exe) pour ouvrir DEYOffice sans l’installer si LibreOffice est déjà présent sur le PC. Vos préférences restent sur votre compte Windows.
- [Archive ZIP](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-1.5.0-Windows.zip) pour récupérer les modèles et le guide avec les programmes. Extrayez l’archive avant de lancer l’installateur.

### Téléchargements individuels

Pour installer une seule application, choisissez son lien dans le tableau. Chaque installateur vérifie la présence de LibreOffice.

| Téléchargement Windows | Utilisation |
| --- | --- |
| [Writer](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-Writer-Setup.exe) | Rédiger des lettres et des comptes rendus en ODT ou DOCX |
| [Calc](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-Calc-Setup.exe) | Suivre un budget et travailler sur des tableaux ODS, XLSX et CSV |
| [Impress](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-Impress-Setup.exe) | Préparer des présentations ODP et PPTX |
| [Draw](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-Draw-Setup.exe) | Créer des schémas et des dessins |
| [Base](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-Base-Setup.exe) | Gérer des bases de données |
| [Math](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-Math-Setup.exe) | Composer des formules mathématiques |
| [Convertisseur](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/DEYOffice-Convertisseur-Setup.exe) | Convertir des lots de fichiers et exporter en PDF |

## Utilisation et confidentialité

L’accueil permet de désactiver l’historique des documents récents. Le convertisseur utilise des copies temporaires locales. LibreOffice peut enregistrer des copies de récupération. Consultez le [guide utilisateur](LISEZ-MOI.txt) pour les paramètres, les raccourcis et la désinstallation.

Les dons sont facultatifs. Au démarrage, vous pouvez ouvrir la page officielle d’Enfants du Désert, de la SPA ou de la Fondation 30 Millions d’Amis. DEYOffice ne reçoit ni les fonds ni les données bancaires. Cochez **Ne plus afficher au démarrage** pour masquer la fenêtre dans toute la suite.

## Vérifier le téléchargement

Avant d’ouvrir un fichier, comparez son empreinte aux [empreintes SHA-256 de DEYOffice 1.5.0](https://github.com/Deyron023/DEYOffice/releases/download/v1.5.0/SHA256SUMS.txt). La [fiche de version](https://github.com/Deyron023/DEYOffice/releases/tag/v1.5.0) détaille les changements. Depuis la version 1.5.0, le lanceur vérifie la signature du catalogue, puis la taille et l’empreinte du paquet avant de proposer son installation.

DEYOffice est un projet indépendant. LibreOffice est édité par The Document Foundation. Ce dépôt diffuse les programmes et leur documentation. Le code source de DEYOffice n’est pas publié.
