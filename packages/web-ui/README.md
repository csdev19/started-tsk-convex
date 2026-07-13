# @starter-tsk-convex/web-ui

Shared UI components library with shadcn/ui and Tailwind CSS v4.

## Setup

1. Install dependencies:
```bash
pnpm install
```

2. Build the library:
```bash
pnpm build
```

3. Watch mode for development:
```bash
pnpm dev
```

## Usage in Apps

### Import Styles

In your app's main CSS file (e.g., `apps/web/src/index.css`):

```css
@import "@starter-tsk-convex/web-ui/styles";
```

Or in your Vite config, the Tailwind plugin will automatically pick up the CSS.

### Import Components

```typescript
import { cn } from "@starter-tsk-convex/web-ui";
// import { Button, Card } from "@starter-tsk-convex/web-ui";
```

### Using shadcn/ui

This package is configured for shadcn/ui. To add components:

```bash
npx shadcn@latest add button --cwd packages/web-ui
```

Components will be added to `src/components/ui/` and can be exported from `src/index.ts`.

## Tailwind Configuration

The package exports a base Tailwind config via CSS (Tailwind v4) and also provides a TypeScript config for apps using Tailwind v3:

- **Tailwind v4**: Import the CSS file directly
- **Tailwind v3**: Import and extend `baseTailwindConfig` from `@starter-tsk-convex/web-ui/tailwind-config`

