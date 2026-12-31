# Invitation digitale – Hadi & Malak

Invitation de mariage animée, en français avec une version arabe. Elle se déroule ainsi :
enveloppe fermée (sans son) → ouverture et verset (son 1, joué en boucle tant qu'on n'a pas touché la flèche)
→ flèche → faire-part, cérémonie, programme, dress code, information, formulaire de réponse, menu,
compte à rebours en direct (son 2).

Les animations reproduisent la vidéo de référence, à partir des images fournies par la cliente (plus de vidéo) :
enveloppe fermée, plus large que l'écran du téléphone comme dans la référence (`media/env-closed*.webp`), qui recule, puis son rabat se lève et se replie
derrière (`media/op-flap.webp`, `op-body.webp`, `op-front.webp` ; à l'intérieur, les magnolias épanouis de la vidéo de
référence, sans sa vapeur, recalés sur l'image fixe de la cliente), une lumière douce monte de la poche comme une vapeur
(`media/mist-a.webp`, `mist-b.webp`, `mist-glow.webp`, animations CSS, environ 2,5 s), les arums poussent de derrière
l'enveloppe et le bouquet s'épanouit à partir d'un point puis ses brins s'allongent (`op-lilies.webp` découpé dans l'image
« enveloppe + fleurs », fond ramené à la couleur de la page ; `op-bouquet.webp` détouré dans la photo nette du bouquet
envoyée par la cliente le 31 déc.), la carte (un peu de travers, ses écritures avec elle) sort de l'enveloppe, la Basmala (en nastaliq, Noto Nastaliq Urdu, pour bien
se distinguer du verset en Amiri Quran) s'y écrit de droite à gauche, puis le verset mot à mot, de droite à gauche (chaque mot apparaît flou et beige pâle, avec un léger halo
blanc, puis devient net dans une encre brun foncé ; les mots suivants se voient déjà, flous, comme dans le film d'origine), puis « صدق الله العلي العظيم » dans l'écriture de la Basmala ; puis la référence de la sourate et la flèche.
Texte du faire-part qui s'écrit (lettre par lettre en français, mot par mot de droite à gauche en arabe), sceau à huit
lobes (`img/seal.webp`) avec la date puis les mains, carte nuage pour « Google Maps / calendrier » (`img/cloud.webp`)
dont les icônes grossissent un instant, eau de la fontaine, rouleau fermé au milieu de la carte puis ruban qui se dénoue
et rouleaux qui s'écartent, code vestimentaire (`img/dress-new.jpg` : les cartes font partie de l'image, seuls leurs
mots sont posés dessus ; les arums sont un calque à part, `img/dress-lilies.webp`, posé sur `img/dress-bg.jpg`, pour
se plier au vent sans entraîner les cartes ; la traîne ondule ; le nœud papillon fait un seul zoom à l'apparition), tissu « Menu » en satin (WebGL : l'image `img/cloth.webp` et son mot,
pliés en grands plis souples avec reflets comme sur la référence ; sans WebGL, l'ancien effet) qui se froisse puis s'envole vers
la gauche, serveur et cocktail, rondelle de citron qui tombe, monogramme tracé à la fin (H en entier, puis M ;
en arabe le même cadre avec les lettres arabes), fin sur un vert olive-brun profond aux plis de satin doux (`img/satin.webp`, sans grain ; `img/grain.webp` n'est plus utilisé).
Les anciens fichiers `media/opening.mp4`, `poster.jpg`, `envelope*.jpg/webp`, `opened-hd.webp`, `img/badge2.webp`,
`img/dress-base.jpg` et `img/smoke0-4.webp` ne sont plus utilisés.
Fumée blanche : une vapeur discrète qui monte lentement en s'enroulant, change de forme et s'évapore, surtout sur
les côtés et presque pas au centre sur les cartes (demande de la cliente du 30 déc. : « naturel et discret » ; dessinée en
WebGL, `img/smoke-wisps.webp` n'est plus utilisé) :
elle sort de l'enveloppe dès son ouverture (dense à la bouche de l'enveloppe, puis elle se disperse sur l'écran en
environ 5 s, en s'éclaircissant), devient abondante au toucher de la flèche et le reste, au même niveau, jusqu'en bas (surtout
sur les côtés ; ses parties épaisses ont une ombre gris perle pour se voir aussi sur le crème), puis s'estompe quand « Avec amour » arrive à l'écran ; le monogramme ne se forme qu'une fois la fumée partie.
Fond : le même papier blanc crème du début à la fin (`img/parchment.webp`, motif sans raccord de 512 px, teinte de base `#f3ebde` = 243, 235, 222, prise sur la référence de la cliente du 30 déc. ; `--bg` dans `index.html`). Si la teinte change, les images posées sur le fond (fleurs de l'ouverture, dress code) doivent être refaites sur le nouveau papier, et le dégradé de `.love` recalculé ; les images
posées directement sur la page (fleurs de l'ouverture, code vestimentaire) ont leur fond ramené à ce papier
(chaque pixel × papier / ancien fond), pour qu'aucun rectangle ne se voie ; la fin passe du papier au vert olive.
Cartes : ivoire crème (`--paper:#faf1e0`, texture `img/paper-ivory.jpg`), jamais blanc pur.
La page n'apparaît qu'une fois ses polices chargées (au plus 2,5 s), pour qu'aucun changement de police ne se voie.
Les verres du programme trinquent ; les arums et la traîne de la robe bougent au vent ; les palmiers et l'eau de l'île bougent.
La fumée et les images qui bougent sont dessinées en WebGL (2D, sans 3D) : si le téléphone ne le permet pas,
les images restent simplement fixes et la fumée n'apparaît pas.
Polices (Google Fonts) : en français, une calligraphie anglaise pour les prénoms et les titres calligraphiés et
Baskerville (Baskervville) pour le texte ; en arabe, Nastaliq (Noto Nastaliq Urdu) pour les prénoms et les titres,
Scheherazade New pour le texte. Les tailles et interlignes de l'arabe sont réglés pour occuper la même place que le français.
Dans la version arabe, tous les nombres (dates, heures, compte à rebours, sceau) sont en chiffres arabes (٠١٢٣٤٥٦٧٨٩) ;
le formulaire accepte un numéro tapé en chiffres arabes et l'envoie en chiffres 0-9.

**Burgues Script** (demandée pour les prénoms et titres en français) est une police payante (Sudtipos) : en attendant
sa licence web, **Pinyon Script** (gratuite, même style de calligraphie anglaise) la remplace. Pour passer à Burgues Script :
1. déposer le fichier web fourni avec la licence dans `fonts/burgues-script.woff2` ;
2. dans `index.html`, ajouter en tête du premier `<style>` :
   `@font-face{font-family:'Burgues Script';src:url(fonts/burgues-script.woff2) format('woff2');font-display:swap}`
   et remplacer `--script:'Pinyon Script',cursive` par `--script:'Burgues Script','Pinyon Script',cursive`
   (et `--amp` de la même façon, pour le « & » de la version arabe) ;
3. dans `vercel.json`, ajouter `fonts` à la liste des dossiers copiés par `buildCommand` ;
4. vérifier les titres sur téléphone (Burgues est plus large : réduire un peu les tailles si un titre déborde).

Les réponses au formulaire sont reçues par **Google Apps Script**. Chaque réponse :
1. est enregistrée dans une **feuille Google** (aucune réponse perdue) ;
2. est envoyée **par e-mail** (à ton Gmail, ou à l'adresse `RSVP_TO`).

**Un seul lien pour tous, sans doublon :** chaque invité indique son **numéro de téléphone**, qui sert d'identifiant.
- Même numéro → **sa ligne est mise à jour** (colonne « Modifiée le »), le mail porte « (modification) ».
  Le numéro est reconnu quel que soit le format : `+225 07 07 12 34 56`, `0707123456`, `00225…`, `+961 3 123 456`, `03 123 456`…
- **Homonymes** : deux « Ali Koteich » ont deux numéros, donc deux lignes. Aucun ne peut écraser l'autre.
- La colonne **« À vérifier »** signale ce qui mérite un coup d'œil : même nom qu'une autre ligne (homonyme ou 2e numéro ?),
  invité déjà cité comme accompagnant par quelqu'un d'autre, ou accompagnant qui a déjà répondu lui-même.
- Le formulaire demande **une seule réponse par foyer**, avec les accompagnants, pour éviter de compter deux fois un couple.

Limite honnête : avec un lien commun, quelqu'un qui utilise volontairement un autre numéro crée une 2e ligne.
Elle n'écrase rien et apparaît dans « À vérifier ».

Colonnes de l'onglet « Réponses » : Reçue le · Réponse · Invité(e) · Téléphone · Accompagnant(s) · Message · Langue · Modifiée le · À vérifier

C'est gratuit, les invités ne créent aucun compte, et les serveurs Google sont joignables depuis la Côte d'Ivoire
(contrairement à Web3Forms, qui refuse le trafic ivoirien).

## Arborescence

```
index.html               la page (textes FR/AR, animations, compte à rebours, formulaire)
favicon.ico, img/favicon-32.png, img/apple-touch-icon.png   icônes (onglet, écran d'accueil iPhone)
js/rsvp.js               validation + envoi des réponses vers le script Google
apps-script/Code.gs      le script Google : feuille + e-mail (à coller dans Apps Script)
apps-script/appsscript.json  manifeste (fuseau Africa/Abidjan), utile si tu passes par clasp
config.js                généré au déploiement, jamais commité (contient l'URL du script)
scripts/gen-config.sh    génère config.js depuis .env (local) ou la variable d'environnement Vercel
tests/                   tests unitaires de la page et du script Google (node:test, aucune dépendance)
.github/workflows/       CI : tests à chaque push
vercel.json              build Vercel : tests, config.js, publication du dossier _site/
audio/ media/ img/       sons, film d'ouverture, illustrations
```

## 1. Réception des réponses (Google, 10 minutes, une seule fois)

1. Sur https://sheets.google.com, crée une feuille vide, par exemple « Réponses mariage Hadi & Malak ».
2. Dans la feuille : **Extensions → Apps Script**.
3. Remplace tout le contenu de `Code.gs` par celui de `apps-script/Code.gs`, puis enregistre (icône disquette).
4. *(Facultatif)* pour recevoir les mails sur une autre adresse que ton Gmail :
   **Paramètres du projet (roue dentée) → Propriétés du script → Ajouter** `RSVP_TO` = l'adresse voulue.
5. **Déployer → Nouveau déploiement** → type **Application Web** :
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
6. **Déployer**, puis autorise l'accès avec ton compte Google.
   Google affiche « Google n'a pas validé cette application » : clique sur **Paramètres avancés → Accéder au projet**.
   C'est normal pour un script personnel (c'est ton propre code, sur ton propre compte).
7. Copie l'**URL de l'application Web** (elle finit par `/exec`). C'est elle qui sert aux étapes 2 et 3.
8. Test de santé : ouvre cette URL dans ton navigateur. Tu dois voir `{"ok":true,"service":"rsvp",...}`.

> Si tu modifies `Code.gs` plus tard : **Déployer → Gérer les déploiements → crayon → Version : Nouvelle version**.
> L'URL reste la même. Si la liste des colonnes change, supprime d'abord l'onglet « Réponses » (le script le recrée).
>
> La ligne `@OnlyCurrentDoc` en tête du script limite son accès à **cette seule feuille** (et pas à tout ton Google Drive).

## 2. Lancer en local

Prérequis : Node 20+ (tests) et Python 3 (petit serveur web).

```bash
cp .env.example .env          # puis colle l'URL /exec dans .env
npm run config                # génère config.js
npm test                      # 24 tests (page + script Google)
npm start                     # http://localhost:8080
```

Envoie une réponse de test depuis la page : elle doit apparaître dans la feuille et dans ta boîte mail
en quelques secondes. Supprime ensuite la ligne de test dans la feuille.

> Sans `config.js`, la page tourne en **mode maquette** : le formulaire affiche le remerciement
> mais n'envoie rien. C'est le cas de l'aperçu sur claude.ai.

## 3. Déployer sur Vercel

Le dépôt contient `vercel.json` : Vercel lance les tests, génère `config.js` depuis la variable d'environnement,
puis ne publie que les fichiers du site (`_site/`). Un test qui échoue bloque la mise en ligne.

1. Sur https://vercel.com, connecte-toi **avec GitHub**.
2. **Add New… → Project**, puis **Import** du dépôt `invitation-hadi-malak`.
3. Laisse **Framework Preset : Other** (les commandes viennent de `vercel.json`).
4. **Environment Variables** : nom `RSVP_ENDPOINT`, valeur = l'URL `/exec` du script Google.
5. **Deploy**. L'adresse s'affiche à la fin, par exemple `https://invitation-hadi-malak.vercel.app`.

Chaque `git push` sur `main` redéploie automatiquement. GitHub Actions (`.github/workflows/tests.yml`)
relance aussi les tests à chaque push.

Liens à envoyer aux invités :
- français : `https://<ton-projet>.vercel.app/`
- arabe : `https://<ton-projet>.vercel.app/#ar`

> Si tu changes l'URL du script Google : Vercel → Settings → Environment Variables → modifier `RSVP_ENDPOINT`,
> puis **Deployments → ⋯ → Redeploy**.

## Modifier le contenu

- Textes français : directement dans `index.html`. Textes arabes : objet `AR` dans le script de `index.html`.
- Rythme des animations : fonctions `runTyping()` (faire-part), `onView(prog…)` (ruban et rouleau),
  `onView($('#menu')…)` (tissu, serveur, icônes) ; les durées sont en millisecondes dans `wait(…)`.
- Choix de la langue : la pastille FR / العربية est sur l'enveloppe fermée, puis reste en petit dans le coin
  pendant toute la visite. Le choix est mémorisé sur le téléphone. Le lien `…/#ar` ouvre directement la version arabe.
- Date du compte à rebours : `EVENT_UTC` (16/01/2027 15h30, heure de Côte d'Ivoire = UTC).
- Lien agenda : fonction `calHref()`. Lien Maps : attribut `href` de `#maps` (remplace-le par l'épingle exacte du lieu).

## Choix techniques (à défendre devant le client)

- **Site statique** : aucun serveur à maintenir, coût nul, rapide sur mobile.
- **Google Apps Script plutôt qu'un service de formulaires** : gratuit, joignable depuis la Côte d'Ivoire,
  les données restent dans le compte Google des mariés, et la feuille sert de sauvegarde et de liste des invités.
- **Feuille d'abord, mail ensuite** : si l'envoi de mail échoue (quota), la réponse est quand même enregistrée.
- **Le numéro de téléphone comme identifiant, jamais le nom** : deux homonymes ne peuvent pas s'écraser l'un l'autre ;
  la comparaison porte sur les 7 derniers chiffres pour reconnaître un même numéro écrit de plusieurs façons.
- **Accès minimal** : `@OnlyCurrentDoc` limite le script à sa propre feuille.
- **Validation des deux côtés** : la page contrôle la saisie, le script la re-contrôle (on ne fait jamais confiance au navigateur).
- **URL hors du dépôt** : injectée au build depuis une variable d'environnement Vercel, pas dans l'historique Git.
- **Tests avant chaque mise en ligne** : le build Vercel échoue si un test échoue ; GitHub Actions les relance à chaque push.
- **Animations légères** : CSS (transform, opacity) et petites images WebP ; la fontaine est un petit canvas qui ne
  tourne que lorsqu'il est à l'écran ; tout s'arrête si le téléphone demande moins d'animations (réglage d'accessibilité).
- **Sons** : une seule piste à la fois. Le son 1 démarre quand l'invité touche l'enveloppe (seul moment où un iPhone
  autorise le son) et tourne en boucle (la partie 1,84 s → 13,96 s, après son silence et sa courte introduction) jusqu'à
  la flèche. Le toucher de la flèche coupe le son 1 en fondu et lance le son 2, qui tourne en boucle à son tour.
  Quand l'invité quitte la page, tout se tait ; quand il revient, seule la piste en cours reprend (si le téléphone refuse
  de la relancer tout seul, le prochain toucher sur la page la relance). Si l'invitation est ouverte deux fois
  (lien touché à nouveau), seule la dernière joue. `audio/son1-loop.mp3` n'est plus utilisé.
- **Images découpées** : bords nets en double résolution (sceau, ornements du monogramme, monogramme arabe, rouleau,
  tissu du menu), sans halo clair (vase, gâteau, verres) ; le bouquet de l'information est opaque, avec ses vraies couleurs.
  Photo du code vestimentaire (`img/dress-base.jpg`) refaite : fond nettoyé (plus de trace floue de l'ancienne carte
  ni de l'ancienne étiquette), carte du dessin aux bords nets avec son ombre, même dessin et mêmes arums.
- **Programme** : chaque titre tient sur une ligne (`white-space:nowrap`, tailles en `cqw`) ; les verres qui trinquent
  sont en bas, face au gâteau ; vase, gâteau et verres sont tournés de -4,5° pour rester droits sur la carte inclinée.
- **Ruban du rouleau** : l'image animée (`img/ribbon.webp`, 2,5 s, jouée une fois) est chargée à l'avance puis reçoit une
  adresse `blob:` neuve à chaque lecture : elle repart toujours de sa première image (avec une adresse partagée, le navigateur
  pouvait la montrer déjà terminée, et le nœud disparaissait sans se défaire).
- **Arabe** : aucun espacement entre les lettres (il casse les liaisons) ; « & » entre les prénoms comme en français
  (variable `--amp`, à passer aussi sur Burgues Script si la licence est prise) ; titre du formulaire en gras, sous-titre
  et information en tailles décroissantes ; « افتحوا الموقع » sur le bouton de la carte.
- **Images** : parenthèse de fin du verset complétée sur l'image finale (`media/opened-hd.webp`), dentelle de l'enveloppe
  plus nette (`media/envelope-hd.webp`), rondelle de citron détourée sans le morceau de cocktail (`img/slice.webp`),
  grain du fond vert (`img/grain.webp`, motif sans raccord visible).

## Risques et points d'attention

- **Données personnelles** : noms, **numéros de téléphone**, accompagnants et messages des invités sont stockés dans la feuille et dans la boîte mail.
  Ne partage la feuille qu'avec les mariés et supprime-la après le mariage. Le formulaire prévient les invités.
- **URL publique** : l'adresse du script est visible dans la page. Quelqu'un pourrait l'utiliser pour envoyer de fausses réponses.
  Garde-fous en place : champ piège anti-robots, contrôle des champs, limite de 60 réponses par heure, formules Excel neutralisées.
  En cas d’abus : nouveau déploiement → nouvelle URL → mets à jour la variable `RSVP_ENDPOINT` sur Vercel.
- **Quota Gmail** : un compte Gmail gratuit peut envoyer 100 mails par jour avec Apps Script. Au-delà, les réponses restent
  enregistrées dans la feuille, seul le mail manque.
- **Offre Vercel** : l'offre gratuite Hobby est réservée à un usage personnel et non commercial. Si ce site est une prestation
  payée pour un client, Vercel demande l'offre Pro (20 $/mois). Pour un usage familial, Hobby convient.
- **Dépôt** : avec Vercel, le dépôt GitHub peut rester **privé**.
- **Musique** : vérifie les droits de diffusion des sons avant l'envoi.
- **Maintenance** : si GitHub annonce la fin d'une version d'action (`actions/checkout@v4`, etc.), monte la version dans `tests.yml`.

## Coût

0 € pour un usage personnel : Vercel Hobby + Google Apps Script (compte Google gratuit).

### Fin du verset (31 déc.)
« صدق الله العلي العظيم » s'écrit sur la carte après le verset, même écriture que la Basmala (Noto Nastaliq Urdu,
classe `.bsm.sdq`), mot par mot de droite à gauche comme le verset. Pour que tout tienne sur la carte, la Basmala est
remontée, le verset un peu resserré (interligne 1.62, corps 4.15cqw, même coupe en 3 lignes) et la légende descend
sous la nouvelle ligne. Le bas de la carte reste caché par la poche de l'enveloppe : ne rien ajouter sous la légende.

### Noms des parents (31 déc.)
Plus de barre entre les noms des parents ni de filet au-dessus des prénoms du couple (demande du père de la mariée).
En arabe, un « و » calligraphié prend la place de la barre : il est redessiné d'après la maquette de la cliente
(`img/waw.svg`, vectorisé depuis le 2e « و » envoyé par la cliente, affiché à 52 px ; aucune police ne l'a) et s'écrit de droite à gauche avec les noms. En français, rien au
milieu : le « & » des noms (« Ali & Ahlam », « Hassan & Maha ») est en Great Vibes, une écriture calligraphiée
(seul ce signe est chargé depuis Google Fonts, paramètre `text=`).
