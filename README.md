# Archipel

Jeu de survie en blocs, jouable dans le navigateur, seul ou à plusieurs. On démarre sur une île flottante avec un planeur, on mine, on fabrique, on automatise, et on finit par construire une fusée pour changer de monde.

Tout est fait maison : textures dessinées par le code, sons synthétisés, aucun fichier d'image ou de son.

## Ce qu'on y trouve

- **Trois mondes** : le Ciel (îles flottantes, villages), la Braise (lave, boss) et l'Éther (faible pesanteur, oxygène à emporter).
- **Survie** : vie, faim, outils à paliers, armures, créatures, agriculture, élevage, troc avec les villageois.
- **Machines et énergie** : éoliennes, panneaux solaires, réacteur nucléaire, fours, fonderie d'alliages, raffinerie, imprimante 3D.
- **Logistique** : tuyaux à objets et à liquides réglables face par face à la clé à molette, filtres, tiroirs, terminal de stockage, téléporteurs.
- **Chimie** : séchoir, décomposeur, extracteur, synthétiseur, substances à effets passagers.
- **Multijoueur** : serveur autoritaire, chat, repères, mode créatif.

## Lancer le jeu

Il faut Node 22.18 ou plus récent.

```bash
npm install
npm run dev
```

Le jeu est alors sur http://localhost:5180. Le même serveur sert la partie solo et la partie en ligne, et s'annonce sur le réseau local.

Pour une version de production :

```bash
npm run build
npm start
```

## Commandes

Touches principales : `E` sac, `T` chat, `J` journal, `B` repères, `Maj` s'accroupir, `Ctrl` courir, `Échap` pause.

Dans le chat : `/gamemode creative`, `/gamemode survival`, `/give`, `/time`, `/tp`. En ligne, ces commandes sont réservées aux administrateurs.

## Sauvegarde

- **Solo** : dans le navigateur (`localStorage`), avec export et import depuis le menu.
- **En ligne** : dans `world.json`, qui contient le monde et les personnages. Son dossier se règle avec `DATA_DIR`.

## Déploiement

Le dépôt fournit un `Dockerfile` (un seul conteneur, port 3000) et un `compose.yaml` prévu pour Traefik.

| Variable | Rôle |
| --- | --- |
| `PORT` | Port d'écoute |
| `DATA_DIR` | Dossier de `world.json` |
| `ARCHIPEL_NAME` | Nom du serveur affiché aux joueurs |
| `OIDC_ISSUER` | Adresse du fournisseur OpenID Connect ; sans elle, le serveur est ouvert à tous |
| `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET` | Client déclaré chez le fournisseur |
| `APP_URL` | Adresse publique du jeu, par exemple `https://archipel.example.com` |
| `OIDC_SCOPES` | Portées demandées (`openid profile email groups` dans `compose.yaml` ; `groups` porte le groupe `admin`) |

La connexion passe par OpenID Connect avec [oidc-app-auth](https://github.com/nathan71370/oidc-app-auth) ; l'adresse de retour à déclarer chez le fournisseur est `<APP_URL>/auth/callback`. Le compte du fournisseur est le compte du jeu : le personnage est rangé sous l'identifiant numérique du compte (`sub`), le pseudo est son nom, et les membres du groupe `admin` sont administrateurs. Un compte dont le `sub` n'est pas un entier positif est refusé. À côté du pseudo, le lien « Mon compte » (`/auth/account`) mène à la page de compte du fournisseur.

Elle est facultative : sans `OIDC_ISSUER`, chacun choisit son pseudo et tout le monde est administrateur, ce qui convient à une partie entre amis sur un réseau local.

## Organisation du code

- `src/` : le jeu côté navigateur (rendu Three.js, interface, sons).
- `src/sim.js`, `src/mobsim.js`, `src/fluids.js`, `src/world.js` : la simulation, partagée entre le navigateur en solo et le serveur en ligne.
- `server/index.js` : serveur HTTP et WebSocket.
- `server/identity.js` : lien entre un compte et son personnage (tests : `npm test`).

## Licence

MIT, voir [LICENSE](LICENSE).
