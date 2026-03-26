# Design System - Türkçe App

This file is the single source of truth for all visual design decisions.
Both CLAUDE.md files reference it. Every component must follow these specs.

---

## Philosophy

Two distinct identities under one roof:

**Web (Teacher)**: "Atelier Moderne"
Inspired by Bauhaus and brutalist editorial design. Raw concrete textures, bold typography,
sharp geometry, vivid accent colors on muted backgrounds. The tool should feel like a
Berlin design studio, not a SaaS dashboard. Think: exposed structure, intentional asymmetry,
typographic hierarchy as the primary visual element.

**Mobile (Student)**: "Zen Garden"
Calm, pastel, focused. Soft shapes, generous whitespace, gentle animations.
The app should feel like a peaceful study room, not a loud game.
Think: Japanese stationery design, Muji, morning light through paper screens.

---

## WEB APP DESIGN SYSTEM (Atelier Moderne v2)

### Layout Architecture (top nav + canvas + side panel)

The layout is NOT a classic SaaS sidebar+content. It is a full-canvas tool with a horizontal nav bar:

```
┌─────────────────────────────────────────────────────────┐
│  TOP NAV BAR  48px                                      │
│  Türkçe  Lessons  Exercises  Students  Vocab  Grammar   │
│  [lesson title + LIVE]              timer  Share  Assign│
├───────────────────────────────────────┬─────────────────┤
│                                       │  SIDE PANEL     │
│           WHITEBOARD                  │  300px          │
│           (main teaching area)        │                 │
│           white bg, auto-growing      │  ┌─────────┐   │
│           parent scrolls              │  │ Vocab   │   │
│                                       │  │ Grammar │   │
│                                       │  │ AI      │   │
│                                       │  └─────────┘   │
│                                       │  concrete-50 bg │
│                                       │                 │
├───────────────────────────────────────┴─────────────────┤
│  TOOLBAR (bottom center, floating, white bg + border)   │
│  B  I  U  |  H1  H2  |  Vocab  Gram  |  [AI Assist →]  │
└─────────────────────────────────────────────────────────┘
```

Key rules:
- **NO icon rail. NO left sidebar panel.**
- Top nav: 48px, white bg, 1px bottom border `concrete-200`
- Top nav logo: "Türkçe" in Syne bold, vermilion hover, links to dashboard
- Top nav links: DM Sans 13px, `concrete-500` default, `concrete-900` + 2px `vermilion-500` bottom underline when active, zero border-radius
- Top nav right (lesson mode): timer (JetBrains Mono), Share button (bordered ghost), Assign exercises (vermilion primary), user avatar
- Whiteboard: pure white bg, 32px-40px padding, flex-1, auto-growing (fieldSizing: content or block list), parent scrolls
- Side panel: 300px, `concrete-50` bg, 1px left border `concrete-200`, tabbed (Vocab / Grammar / AI)
- Toolbar: the **ONLY floating element** — sticky bottom of whiteboard, 1px top border, formatting tools + AI assist button
- ALL corners sharp (0px radius) on nav links, toolbar buttons, status badges
- Only exceptions: badges (4px), CEFR pills (4px), cards on other pages (6-8px max)

### AI Chat Bubbles (side panel — AI tab)

```
Teacher messages (user):
  - Right-aligned (flex justify-end)
  - concrete-100 bg, concrete-800 text
  - No border, no badge

AI responses (assistant):
  - Left-aligned
  - white bg, vermilion-50 tint (bg-vermilion-50)
  - 2px left border vermilion-200
  - Small "AI" badge: top-left or inline, 10px JetBrains Mono, vermilion-400

Structured content preview (when insertable):
  - Shown below the AI message bubble
  - Two buttons side by side:
      "Add to whiteboard" → bg vermilion-500, text white, hover vermilion-600, NO radius
      "Dismiss"           → ghost (no bg, no border, concrete-500 text, hover concrete-900)
  - After "Add to whiteboard" is clicked: buttons disappear, content inserted as AI block
  - After "Dismiss": buttons disappear, content NOT inserted
```

### AI Blocks (whiteboard, post-insertion)

```
AI blocks appear inline in the whiteboard writing area when teacher clicks "Add to whiteboard":

  - 2px left border vermilion-200
  - Background: vermilion-50
  - Padding: 12px 16px
  - "AI" label: absolute top-right, 10px JetBrains Mono, vermilion-400
  - contenteditable="true" — teacher can edit freely after insertion
  - Dismiss "✕" button: top-right, concrete-400 hover concrete-700
  - Margin-bottom: 16px (same as note blocks)
```

### Color Palette

```css
:root {
  /* Structural grays (warm concrete, NOT blue-gray) */
  --concrete-50:  #faf9f7;
  --concrete-100: #f0eee9;
  --concrete-200: #e2dfd8;
  --concrete-300: #c8c4ba;
  --concrete-400: #a9a498;
  --concrete-500: #8a8578;
  --concrete-600: #6b665b;
  --concrete-700: #504c44;
  --concrete-800: #37342e;
  --concrete-900: #1e1c18;

  /* Primary accent: Vermilion (Bauhaus red-orange) */
  --vermilion-50:  #fef4f0;
  --vermilion-100: #fde0d4;
  --vermilion-200: #fbbda6;
  --vermilion-300: #f79470;
  --vermilion-400: #f06b3a;
  --vermilion-500: #e04a15;  /* Primary actions, active states */
  --vermilion-600: #b83b10;
  --vermilion-700: #8a2c0c;
  --vermilion-800: #5c1e08;
  --vermilion-900: #3a1205;

  /* Secondary: Bauhaus Blue (grammar annotations, links) */
  --bauhaus-50:  #eef2f9;
  --bauhaus-100: #d0dbef;
  --bauhaus-200: #a6b9de;
  --bauhaus-300: #7291c8;
  --bauhaus-400: #4a6fb0;
  --bauhaus-500: #2d4f8e;
  --bauhaus-600: #233d6e;
  --bauhaus-700: #1a2d50;
  --bauhaus-800: #111e35;
  --bauhaus-900: #0a1120;

  /* Tertiary: Mustard (vocabulary highlights) */
  --mustard-50:  #fef9ee;
  --mustard-100: #fcefc5;
  --mustard-200: #f9de8a;
  --mustard-300: #f5c94f;
  --mustard-400: #e8b423;
  --mustard-500: #c4960e;
  --mustard-600: #96720a;
  --mustard-700: #6b5107;
  --mustard-800: #453404;
  --mustard-900: #2b2003;

  /* Semantic */
  --success: #3d8b5e;
  --warning: #c4960e;
  --error:   #c43a31;
  --info:    #2d4f8e;

  /* Surfaces */
  --surface-page:    #faf9f7;
  --surface-card:    #ffffff;
  --surface-rail:    #1e1c18;
  --surface-hover:   #f0eee9;
  --surface-active:  #e2dfd8;

  /* Borders */
  --border-subtle:  #e2dfd8;
  --border-default: #c8c4ba;
  --border-strong:  #6b665b;
}

/* Dark mode */
[data-theme="dark"] {
  --surface-page:    #1e1c18;
  --surface-card:    #2a2721;
  --surface-rail:    #141210;
  --surface-hover:   #37342e;
  --surface-active:  #504c44;
  --border-subtle:   #37342e;
  --border-default:  #504c44;
  --border-strong:   #8a8578;
}
```

### Typography

```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --font-display: 'DM Sans', sans-serif;
  --font-body:    'DM Sans', sans-serif;
  --font-mono:    'JetBrains Mono', monospace;
}

/* Type scale */
--text-xs:   0.75rem;    /* 12px: timestamps, labels */
--text-sm:   0.8125rem;  /* 13px: secondary, meta */
--text-base: 0.9375rem;  /* 15px: body, whiteboard text */
--text-lg:   1.125rem;   /* 18px: section heads */
--text-xl:   1.5rem;     /* 24px: page titles */
--text-2xl:  2rem;       /* 32px: hero/stat numbers */
```

### Whiteboard Components

```
Section headers:
  - text-xs (10px), font-weight 700, uppercase, letter-spacing 0.12em
  - concrete-500 color, 1px bottom border concrete-200
  - margin-bottom 12px

Note blocks:
  - 2px left border concrete-300 (hover: vermilion-500)
  - padding: 6px 0 6px 16px
  - Timestamp: absolute right, mono 10px, concrete-300, opacity 0 -> 1 on block hover

Vocabulary highlights (inline):
  - background mustard-100, color mustard-800
  - 2px bottom border mustard-400
  - padding: 0 3px, font-weight 500
  - hover: background mustard-200, cursor pointer

Grammar annotations (inline):
  - background bauhaus-100, color bauhaus-800
  - JetBrains Mono, font-size 13px
  - padding: 0 3px

Toolbar (sticky bottom of whiteboard — the ONLY floating element in the lesson view):
  - concrete-50 bg, 1px top border
  - Tool buttons: 30x28px, mono font, NO radius, 1px border on hover
  - Active tool: concrete-900 bg, concrete-50 text
  - AI assist button: vermilion text + border, right-aligned, icon + text
  - Floats at bottom of whiteboard area, sits above side panel (z-index aware)
```

### Buttons

```
Primary:   bg vermilion-500, text white, hover vermilion-600, NO radius
Secondary: bg transparent, border 1px concrete-300, text concrete-700, hover bg concrete-100, NO radius
Ghost:     bg transparent, no border, text concrete-500, hover text concrete-900
Sizes:     small 28px, default 32px, large 40px
```

### Badges / Tags

```
CEFR levels (4px radius only):
  A1: mustard-100 bg, mustard-700 text
  A2: mustard-50 bg, mustard-600 text
  B1: bauhaus-100 bg, bauhaus-700 text
  B2: bauhaus-50 bg, bauhaus-600 text
  C1: vermilion-100 bg, vermilion-700 text
  C2: vermilion-50 bg, vermilion-600 text

Status badges (NO radius):
  draft:     concrete-100 bg, concrete-600 text
  live:      success at 12% opacity bg, success text
  completed: bauhaus-100 bg, bauhaus-700 text
```

### Data Tables

```
- Header: concrete-100 bg, text-xs (10px) uppercase, letter-spacing 0.08em, concrete-500 text
- Rows: white bg, 1px bottom border concrete-100
- Hover: concrete-50 bg
- Numbers: JetBrains Mono
- Cell padding: 10px 16px
- NO border-radius on table or cells
```

### Iconography

- Lucide icons throughout (bundled with shadcn/ui)
- Rail icons: 18px, stroke-width 1.5
- Inline icons: 16px, stroke-width 1.5
- Empty state icons: 24px
- Color: inherit from parent text color

### Tailwind Config Extensions

```typescript
{
  theme: {
    extend: {
      colors: {
        concrete: { 50:'#faf9f7', 100:'#f0eee9', 200:'#e2dfd8', 300:'#c8c4ba', 400:'#a9a498', 500:'#8a8578', 600:'#6b665b', 700:'#504c44', 800:'#37342e', 900:'#1e1c18' },
        vermilion: { 50:'#fef4f0', 100:'#fde0d4', 200:'#fbbda6', 300:'#f79470', 400:'#f06b3a', 500:'#e04a15', 600:'#b83b10', 700:'#8a2c0c', 800:'#5c1e08', 900:'#3a1205' },
        bauhaus: { 50:'#eef2f9', 100:'#d0dbef', 200:'#a6b9de', 300:'#7291c8', 400:'#4a6fb0', 500:'#2d4f8e', 600:'#233d6e', 700:'#1a2d50', 800:'#111e35', 900:'#0a1120' },
        mustard: { 50:'#fef9ee', 100:'#fcefc5', 200:'#f9de8a', 300:'#f5c94f', 400:'#e8b423', 500:'#c4960e', 600:'#96720a', 700:'#6b5107', 800:'#453404', 900:'#2b2003' },
      },
      fontFamily: {
        display: ['DM Sans', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'none': '0px',
        'sm': '4px',
        DEFAULT: '6px',
        'md': '8px',
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.4' }],
        'sm': ['0.8125rem', { lineHeight: '1.5' }],
        'base': ['0.9375rem', { lineHeight: '1.6' }],
        'lg': ['1.125rem', { lineHeight: '1.4' }],
        'xl': ['1.5rem', { lineHeight: '1.3' }],
        '2xl': ['2rem', { lineHeight: '1.2' }],
      },
      boxShadow: {
        'card-hover': '0 2px 8px rgba(0,0,0,0.04)',
      },
      letterSpacing: {
        'section': '0.05em',
        'table-head': '0.08em',
        'rail': '0.12em',
      },
    },
  },
}
```

---

## MOBILE APP DESIGN SYSTEM (Zen Garden)

### Color Palette

```css
:root {
  /* Base: warm paper tones */
  --paper-50:  #fefdfb;
  --paper-100: #faf7f2;
  --paper-200: #f3ede4;
  --paper-300: #e8dfd2;
  --paper-400: #d4c9b8;
  --paper-500: #b5a898;
  --paper-600: #8c8074;
  --paper-700: #635952;
  --paper-800: #3e3731;
  --paper-900: #231f1b;

  /* Primary: Sage Green (calm, natural) */
  --sage-50:  #f2f6f3;
  --sage-100: #dce6de;
  --sage-200: #b9cebe;
  --sage-300: #90b096;
  --sage-400: #6d9475;  /* Primary actions, progress bars */
  --sage-500: #4e7a56;
  --sage-600: #3b5e42;
  --sage-700: #2a4430;
  --sage-800: #1c2e20;
  --sage-900: #101b13;

  /* Accent: Soft Terracotta (warmth, encouragement) */
  --terra-50:  #fdf5f2;
  --terra-100: #f9e4db;
  --terra-200: #f2c7b5;
  --terra-300: #e8a48a;
  --terra-400: #d9826a;  /* Streak flames, achievements */
  --terra-500: #c06048;
  --terra-600: #964a38;
  --terra-700: #6e3628;
  --terra-800: #48231a;
  --terra-900: #2e160f;

  /* Highlight: Lavender (vocabulary, grammar tags) */
  --lavender-50:  #f6f4fb;
  --lavender-100: #e8e3f5;
  --lavender-200: #d1c7ea;
  --lavender-300: #b5a5da;
  --lavender-400: #9a85c8;  /* Vocab cards, special highlights */
  --lavender-500: #7e66b0;
  --lavender-600: #624f8b;
  --lavender-700: #483a66;
  --lavender-800: #302644;
  --lavender-900: #1c1628;

  /* XP / Rewards: Warm Gold */
  --gold-50:  #fdf9ef;
  --gold-100: #f9edc8;
  --gold-200: #f3db8e;
  --gold-300: #e9c44e;
  --gold-400: #d4a82a;  /* XP numbers, stars, achievements */
  --gold-500: #b18b15;
  --gold-600: #876a0f;
  --gold-700: #604b0a;
  --gold-800: #3d3006;
  --gold-900: #241c03;

  /* Semantic */
  --correct:   #4e7a56;  /* sage-500 */
  --incorrect: #c06048;  /* terra-500 */
  --streak:    #d9826a;  /* terra-400 */
}
```

### Typography (NativeWind / React Native)

```
- Use system fonts (SF Pro on iOS, Roboto on Android)
- This keeps it lightweight and native-feeling

Sizes:
  caption:  12px / regular
  small:    13px / regular
  body:     15px / regular
  subtitle: 17px / medium (500)
  title:    20px / semibold (600)
  hero:     28px / bold (700)
  stat:     36px / bold (700) - for XP, streak numbers

Line heights: 1.4 for headings, 1.6 for body
Letter spacing: -0.01em for hero/stat (tighter), 0 for body
```

### Component Patterns

**Cards**
```
- Background: white (paper-50 in dark mode: paper-800)
- Border-radius: 16px (softer, more organic than web)
- Padding: 16px
- Shadow: 0 1px 3px rgba(0,0,0,0.06) - barely there
- NO hard borders. Shadows + bg contrast separate cards from page.
```

**Exercise cards (in inbox)**
```
- Left color bar: 3px, rounded, color matches exercise type:
    multiple_choice: sage-400
    fill_blank: lavender-400
    match_pairs: terra-400
    translation: bauhaus color? No, use gold-400
    conjugation: sage-300
- Type icon: 24px, muted (paper-500)
- Title: subtitle size, paper-900
- Due date: caption size, paper-500
- Unread indicator: sage-400 dot, 8px
```

**Progress elements**
```
Circular progress:
  - Track: paper-200, 6px stroke
  - Fill: sage-400, 6px stroke, rounded caps
  - Center: stat number in paper-900

XP bar:
  - Track: paper-200, 8px height, full radius
  - Fill: gold-400, animated width transition (300ms ease-out)

Streak counter:
  - Flame icon in terra-400
  - Number in paper-900, stat size
  - "day streak" label in paper-500, caption

Accuracy chart:
  - Line: sage-400, 2px
  - Fill below: sage-400 at 10% opacity
  - Dots: sage-500, 6px, white 2px border
```

**Flashcard**
```
- Width: screen minus 32px padding
- Height: 200px
- Background: white
- Border-radius: 20px
- Shadow: 0 4px 12px rgba(0,0,0,0.08)
- Front: Turkish word centered, title size
- Back: English translation, subtitle size, paper-600
- Flip animation: 400ms, rotateY, slight scale bounce at end
- Swipe right: correct (sage glow), swipe left: needs review (terra glow)
```

**Buttons**
```
Primary:   bg sage-400, text white, radius 12px, height 48px
Secondary: bg paper-200, text paper-700, radius 12px, height 48px
Answer:    bg white, border 1.5px paper-300, radius 12px, height 52px
           Selected: border sage-400, bg sage-50
           Correct:  border sage-500, bg sage-50, checkmark icon
           Wrong:    border terra-500, bg terra-50, X icon, gentle shake animation
Ghost:     no bg, no border, sage-500 text
```

**Tab bar**
```
- Background: white, slight top shadow
- Icons: 24px
- Inactive: paper-400
- Active: sage-500, with filled icon variant
- Label: 10px, below icon
- No indicator line/dot, the filled icon IS the indicator
```

**Input fields**
```
- Background: paper-100
- Border: none (borderless inputs feel calmer)
- Border-radius: 12px
- Height: 48px
- Focus: 2px sage-300 ring
- Placeholder: paper-400
- Text: paper-900
```

### Layout Rules (Mobile)

```
- Screen padding: 20px horizontal
- Section spacing: 24px vertical
- Card gap: 12px
- Safe area: respect iOS notch + home indicator
- Pull-to-refresh: sage-400 spinner
- Skeleton loading: paper-200 shimmer on paper-100 base
- Transitions: 250ms ease-out for screen changes
- Haptics: light impact on tap, medium on correct, heavy on streak milestone
```

### Animation Guidelines

```
- Page transitions: slide from right (push) or fade (tab switch)
- Card press: scale(0.97) on press-in, spring back on release
- Correct answer: gentle scale bounce (1.0 -> 1.05 -> 1.0) + sage glow
- Wrong answer: horizontal shake (3px, 3 cycles, 300ms)
- XP gain: number flies up from source, settles into XP bar
- Streak increment: flame does a small jump, number counts up
- Flashcard flip: 3D rotateY with slight perspective
- List items: staggered fade-in on load (50ms delay between items)
- Pull to refresh: custom sage-colored spinner
```

---

## SHARED DESIGN TOKENS

Things that stay consistent across both apps:

```
CEFR Level Colors (same on web and mobile):
  A1: warm and easy   -> mustard/gold family
  A2: still warm       -> mustard/gold lighter
  B1: transitioning    -> blue/bauhaus family (web) / lavender (mobile)
  B2: getting serious  -> blue/bauhaus darker (web) / lavender darker (mobile)
  C1: advanced         -> vermilion/terra family
  C2: mastery          -> vermilion/terra darker

Exercise Type Icons (consistent naming):
  multiple_choice: CircleDot
  fill_blank:      TextCursorInput
  match_pairs:     ArrowLeftRight
  translation:     Languages
  drag_reorder:    GripVertical
  conjugation:     Table2
  listening:       Headphones

Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64
Border radius: web uses 6-8px max, mobile uses 12-20px (softer)
```

---

## Anti-Patterns (NEVER DO)

- Generic blue-on-white SaaS look
- Purple gradients
- Oversized rounded corners on web (max 8px)
- Drop shadows heavier than 0.04 opacity on web
- Neon or high-saturation colors
- Default Tailwind gray (blue-gray). Always use the warm concrete/paper scales.
- Inter, Roboto, Arial, system-ui as a deliberate font choice
- Rainbow color coding (use 2-3 color families max)
- Cards with both border AND shadow (pick one per context)
- Centered narrow content on a wide screen (web)
- Any UI element that looks like it could be from any other app
