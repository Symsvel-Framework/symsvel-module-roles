# SymsvelModuleRoles

<!-- symsvel-brand:start -->
<p align="center">
  <a href="https://symsvel.com/"><img src="https://raw.githubusercontent.com/Symsvel-Framework/symsvel-tooling/07264829c404bcaecf1d8ce25c6a71e5beab2ae9/resources/documentation/theme/mark.png" alt="SymSvel Framework" width="48"></a>
  &nbsp;&nbsp;
  <a href="https://doc.symsvel.com/"><img src="https://raw.githubusercontent.com/Symsvel-Framework/symsvel-tooling/07264829c404bcaecf1d8ce25c6a71e5beab2ae9/resources/documentation/theme/zeko.webp" alt="Zeko, le gecko SymSvel" width="88"></a>
</p>
<p align="center"><a href="https://symsvel.com/">Site officiel</a> · <a href="https://doc.symsvel.com/">Documentation développeur</a></p>
<!-- symsvel-brand:end -->

> [!IMPORTANT]
> **Vous souhaitez utiliser SymSvel ? Rendez-vous sur [SymSvel CLI](https://github.com/Symsvel-Framework/symsvel-cli).** Ce dépôt est un **composant du framework**, pas un point d'installation autonome. Création de projets, installation des modules et mises à jour passent par la CLI. Les éventuelles commandes Composer, npm ou Symfony décrites ci-dessous concernent le travail des mainteneurs, sauf indication explicite contraire.

> [!WARNING]
> **SymSvel est en cours de développement.** Les fonctionnalités et procédures peuvent évoluer ou présenter des anomalies. **Utilisation à vos risques et périls.**

Module SymSvel (manifest schema 1).

## Intégration continue GitHub-hosted (22/11/2026)

Les workflows de ce dépôt public s'exécutent sur **GitHub-hosted Ubuntu 24.04**, avec les dépendances installées dans chaque job (plus de runner Docker local). Le workflow actif est `.github/workflows/qa.yml`. Les jobs PHP 8.4 et d'intégration BO SvelteKit/Node.js 24 restent actifs, avec installation de Chromium et de ses dépendances Ubuntu.

Les runners auto-hébergés du mainteneur restent réservés à `symsvel-packages` et `symsvel-recipes` (privés). Les CI et les crash-tests locaux sont des validations distinctes.


## Migrations natives (chantier DBAL)

Les sources immuables utilisent désormais des noms `Migration/VersionYYYYMMDDHHMMSS.php`. Le compilateur du Tooling conserve leur version Doctrine et convertit les opérations `Schema` en SQL selon la plateforme DBAL active. La création de la table et le peuplement initial des quatre rôles sont deux migrations distinctes, dans cet ordre. Cette branche est à valider avec le Tooling associé : tests automatisés et crash-tests PostgreSQL/MySQL avant merge. Ne pas utiliser avec l'ancien compilateur.

## Compatibilité MySQL (11/11/2026)

La colonne booléenne des rôles natifs est nommée `is_system` dans la migration de création et dans le seed initial. L'ancien identifiant `system` provoquait une erreur SQL 1064 sous MySQL 8.4 car il est réservé. Les versions et l'ordre des deux migrations restent inchangés. Les installations déjà migrées avec l'ancien schéma doivent être traitées séparément avant toute réexécution ; ne pas effacer manuellement un état de récupération de migration.

Le mapping Doctrine ORM de `back/src/Entity/Role.php` conserve la propriété PHP `$system`, le constructeur et la méthode `isSystem()`, tout en ciblant explicitement la colonne SQL `is_system` avec `#[ORM\Column(name: 'is_system', ...)]`. Ainsi, les appels PHP existants ne changent pas.

## Licence MIT et contributions

Ce dépôt est distribué sous [licence MIT](LICENSE). Le code peut être utilisé, modifié et redistribué, y compris dans des projets commerciaux ou propriétaires, dans les conditions de cette licence (notamment la conservation de la notice de copyright et de licence).

**Contribuer :** créer un fork, puis proposer une pull request vers `dev` lorsque cette branche existe, sinon vers la branche par défaut. Expliquer la modification et fournir les tests et la documentation concernés. Les mainteneurs conservent la maîtrise des revues, des validations (CI et crash-tests), de l'intégration et des releases officielles. Une PR ne garantit pas son acceptation.

**Versions officielles :** seules les versions diffusées par l'organisation [Symsvel-Framework](https://github.com/Symsvel-Framework) sont officielles. Les forks sont libres sous MIT, mais ne doivent pas être présentés comme officiellement approuvés par les mainteneurs. Cette distinction n'ajoute aucune restriction aux droits accordés par la licence MIT sur le code.

## Participer et soutenir le projet

SymSvel est un projet en cours de développement. Pour contribuer, proposer une amélioration ou échanger avec le mainteneur : **[xavier@xavier-tezza.fr](mailto:xavier@xavier-tezza.fr)**.

SymSvel vous est utile et vous souhaitez me remercier ? **Offrez-moi une bière ! 🍺** (lien PayPal à compléter avant l'ouverture publique).

## Promotion stable (24/11/2026)

Les contraintes Composer de publication sont stables (`^1.0`), sans modifier le canal `dev`. Publier après les dépendances, leur indexation et les CI vertes. CT stable distinct.

## Maintenance Composer / Composer maintenance (2026-12-18)

FR : le catalogue Satis public `https://packages.symsvel.com` est déclaré explicitement dans `.github/dependabot.yml` pour les seuls jobs Composer. Le proxy Dependabot a bloqué cet hôte (`egress not allowlisted`, HTTP 403) malgré son accès public. Le registre ne requiert ni secret ni authentification ; Packagist, les contraintes Composer, la sélection des mises à jour et les règles de maintenance existantes restent inchangés. La configuration doit être présente sur la branche par défaut `main` pour être active ; les mises à jour restent ciblées sur `dev`. Vérifier le prochain job Composer Dependabot avant de conclure à la résolution de l'incident.

EN: the public Satis catalogue `https://packages.symsvel.com` is explicitly declared in `.github/dependabot.yml` for Composer jobs only. The Dependabot proxy blocked this host (`egress not allowlisted`, HTTP 403) despite its public availability. The registry requires no secret or authentication; Packagist, Composer constraints, update selection and existing maintenance rules remain unchanged. The configuration must be present on the default `main` branch to be active; version updates still target `dev`. Verify the next Dependabot Composer job before declaring the incident resolved.
