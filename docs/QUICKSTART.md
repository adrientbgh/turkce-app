# Quick Start - Türkçe App

## Prérequis

```bash
node -v   # v20+ requis
npm -v    # v10+ requis
git -v    # Git installé
docker -v # Docker pour Supabase local (optionnel au début)
```

Installer Claude Code si pas encore fait:
```bash
npm install -g @anthropic-ai/claude-code
```

## Démarrage

```bash
# 1. Aller dans le projet
cd turkce-app

# 2. Initialiser git
git init
git add .
git commit -m "initial scaffold"

# 3. Lancer le setup
chmod +x setup.sh
./setup.sh

# 4. Lancer Claude Code
claude
```

## Premiers pas dans Claude Code

### Étape 1: Initialisation
```
/init
```
Claude va lire le projet, le CLAUDE.md, et proposer des améliorations. Accepte ses suggestions.

### Étape 2: Setup Web App
Dis à Claude:
```
Setup the Next.js 14 web app in /web-app:
- App Router, TypeScript strict
- Tailwind CSS with the color palette from CLAUDE.md
- shadcn/ui (install: button, card, dialog, command, tabs, badge, table, sheet, tooltip, input, textarea, separator)
- next-themes for dark mode
- AppShell layout with collapsible sidebar
- Zustand + TanStack Query
- Geist font
```

### Étape 3: Setup Mobile App
```
Setup the Expo app in /mobile-app:
- Expo SDK 52, TypeScript
- Expo Router with bottom tabs (Home, Exercises, Vocabulary, Progress, Profile)
- NativeWind for Tailwind styling
- Zustand + TanStack Query
- react-native-reanimated + gesture-handler
```

### Étape 4: Supabase
```
Setup Supabase:
- Initialize supabase in /supabase
- Create the initial migration with the full schema from CLAUDE.md
- Add RLS policies (teacher sees everything, student sees only their own data)
- Create the shared Supabase client in /shared/lib/supabase.ts
- Generate TypeScript types from the schema
```

### Étape 5: Construire feature par feature
```
/feature whiteboard
/feature exercise-builder
/feature vocabulary-bank
/exercise-type multiple_choice
/exercise-type fill_blank
```

## Commandes Claude Code utiles

| Commande            | Ce que ça fait                                              |
|---------------------|-------------------------------------------------------------|
| `/init`             | Analyse le projet, génère/améliore CLAUDE.md                |
| `/feature X`        | Scaffold une feature complète                               |
| `/exercise-type X`  | Crée un nouveau type d'exercice (web builder + mobile runner)|
| `/migration X`      | Crée une migration Supabase                                 |
| `/status`           | Check l'état du projet (types, lint, tests, plan)           |
| `/improve-prompt X` | Améliore un prompt AI                                       |
| `/test-ui X`        | Teste une page avec Playwright (navigateur réel)            |
| `/generate-test X`  | Génère un fichier de test Playwright depuis un flow         |
| `#`                 | Ajouter un mémo rapide à la mémoire du projet              |

## MCP Servers

Le projet est configuré avec **Playwright MCP** (`.mcp.json`).

Playwright permet à Claude de:
- Ouvrir un vrai navigateur et tester ton app
- Naviguer, cliquer, remplir des formulaires
- Prendre des screenshots à différentes tailles
- Vérifier les caractères turcs, le responsive, le dark mode
- Générer des tests Playwright automatiquement

Pour tester une page:
```
/test-ui whiteboard
```

Pour générer un test automatisé:
```
/generate-test Teacher creates a lesson, adds vocabulary, and assigns an exercise
```

## Permissions

Tout est en auto-accept (`.claude/settings.json`):
- `Bash(*)`, `Read(*)`, `Write(*)`, `Edit(*)`, `mcp__playwright__*`
- Claude Code ne te demandera JAMAIS de confirmer une action
- Si tu veux restreindre plus tard, édite `.claude/settings.json`

## Tips pour être efficace

1. **Plan Mode d'abord**: Pour les grosses features, dis "plan the whiteboard feature" avant "build the whiteboard". Claude va poser des questions et proposer un plan.

2. **Petit commits**: Après chaque feature qui marche, fais un commit. Tu peux dire "commit this with a good message".

3. **Utilise /status souvent**: Ca te donne un snapshot de où tu en es.

4. **Branche par feature**: Dis "create a branch for the exercise system" avant de commencer.

5. **Teste en live**: Garde `npm run dev` dans un autre terminal pour voir les changements en temps réel.
