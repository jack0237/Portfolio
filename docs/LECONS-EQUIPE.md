# Leçons de l'équipe de sous-agents

Copie de la note vault `30_Resources/Leçons - équipe de sous-agents.md` (2026-12-05). Les passages Android, mobile, Docker et Expo ne s'appliquent pas à ce site web.

## 📝 Key Insights
### Commun à tous les rôles

1. **« Vérifié » veut dire « prouvé dans les conditions réelles ».** Ne jamais écrire « vérifié sur
   l'appareil » sans la preuve des conditions (ex. app tuée : `pidof` vide au moment du tap ;
   donnée en base : la ligne SQL citée). *Erreur : « Mangé depuis la notification, app non ouverte :
   vérifié » alors que l'app tournait encore ; le défaut bloquant QA2-01 est passé.*
2. **Le rapport sépare trois colonnes** : vérifié sur l'appareil / vérifié seulement par des tests /
   non vérifié. Les faits sont cités tels qu'observés (pas « collation » quand c'était le goûter).
3. **Remettre en état ce qu'on a modifié** et le lister : alarmes de test, `adb reverse` redirigés
   vers un proxy, données de dev, conteneurs, processus. *Erreur : alarmes de test à 00:40 et
   `adb reverse` pointant vers un proxy arrêté, laissés après la QA.*
4. **Appareils Android** : toujours `adb -s <série>` (un second appareil a été branché en cours de
   route). Avant toute capture ou `uiautomator dump`, vérifier que la fenêtre au premier plan est
   bien l'app (`dumpsys window | grep mCurrentFocus`) et filtrer les nœuds sur son paquet. Jamais
   l'écran d'accueil ni le rideau de notifications non recadré. *Erreur : un dump lancé avant
   l'ouverture de l'app a lu la liste des applications personnelles de l'utilisateur.*
5. **Docker** : projet compose dédié et port libre, jamais de prune global, jamais toucher aux
   conteneurs d'autres projets (`deliver-*`).
6. **Rapports courts** (≤ 40 lignes) et preuves plutôt que captures quand une requête SQL, un
   `dumpsys` ou un log suffit.

### developer

1. **Un mock de module natif ou de service externe se calque sur la source réelle.** Citer le
   fichier qui produit la forme (ex. `NotificationSerializer.java`) ou une charge utile capturée
   pour de vrai. *Erreurs : test « dataString » placé dans `content.data`, forme qui n'existe pas
   (QA2-01) ; test de réparation après arrêt forcé qui simulait un `getAllScheduledNotificationsAsync`
   qui « perd » les ids, alors qu'il lit le magasin d'expo, pas l'AlarmManager.*
2. **Chaque correctif arrive avec un test qui échoue sur l'ancien code** (le dire dans le commit).
3. **Un correctif ne doit pas élargir le comportement ailleurs** : rejouer les cas voisins.
   *Erreur : la correction « Œufs » (singulier par sous-chaîne) a fait bloquer poivrons, poisson,
   noisettes et « chocolat noir ».*
4. **Pièges récurrents à traiter dès la première version, pas en revue** :
   - concurrence et idempotence (contrôle puis écriture = course : réserver avant, verrou
     consultatif, `ON CONFLICT`) ; *limite de connexion contournable en parallèle, double
     application d'un même opId, collisions de créneau* ;
   - temps : fuseau, changement d'heure, **passage de minuit avec l'écran ouvert**, fenêtres
     « 7 jours » mesurées en heures depuis maintenant (pas jusqu'à minuit J+6) ;
   - normalisation de texte : `toLowerCase()` avant les ligatures (Œ), comparaison par mots
     entiers ;
   - boucles de rendu : un `load` dépendant d'une version ne doit jamais incrémenter cette version ;
   - hors ligne : ne jamais conclure « hors ligne » parce qu'une requête secondaire a échoué ;
   - statuts définitifs vs à réessayer clairement séparés (`rejected` ≠ `retry`) ;
   - derrière Traefik : `trustProxy` limité au réseau du proxy.
5. **Une app mobile n'est pas « terminée » tant que le build release n'a pas été construit et
   lancé** (bundle embarqué, R8 actif). *Erreur : R8 a renommé la base Room de WorkManager, crash
   au démarrage du premier APK release alors que le debug marchait.* Vérifier aussi le buffer
   `logcat -b crash`.
6. **Chaque verbe de la spec doit correspondre à un chemin réellement utilisable.**
   *Erreur : « ou choisir lui-même » un dîner était impossible (blocs 3/2/2 → toujours une 4ᵉ
   recette, 422), découvert seulement en revue finale.*

### code-reviewer et ux-reviewer

1. **Rejouer le scénario, pas seulement lire le code** : les findings les plus utiles (boucle
   infinie hors ligne, `/sync` bloqué par une seule opération invalide) venaient de reproductions.
2. **Vérifier que les tests testent la réalité** : comparer les mocks aux sources natives et aux
   contrats (`docs/API.md`), et signaler un test qui ne peut pas échouer.
3. **Revue d'un correctif = chercher la régression qu'il introduit** (voir developer §3).
4. UX : compter les taps réels, juger l'écran **à l'heure où il pose problème** (fin de journée
   avec des repas oubliés), contraste des cibles interactives ≥ 3:1.

### qa-tester

1. **Partir de la checklist manuelle et la dérouler dans les vraies conditions** (app tuée,
   serveur coupé par proxy, arrêt forcé) : c'est la QA qui a trouvé QA2-01 et la reprise silencieuse
   de dîners en N+1.
2. **Tester les chemins asymétriques** : semaine N+1 déjà créée par un effet de bord, actions
   depuis la notification hors premier plan, création concurrente.
3. Un test qui reproduit un défaut reste rouge jusqu'au correctif ; le développeur ne le modifie pas.

