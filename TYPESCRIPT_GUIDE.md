# TypeScript and React + TypeScript Learning Guide

This guide distills the TypeScript concepts used in this portfolio project. It is intended as a codebase-specific reference: examples and file links point to patterns already present here, with a final section of exercises for concepts worth exploring next.

## Start with the project configuration

The application compiler settings are in [`tsconfig.app.json`](./tsconfig.app.json); [`tsconfig.node.json`](./tsconfig.node.json) applies to `vite.config.ts`. The `build` script runs `tsc -b` before Vite creates the production bundle.

Important settings in this project:

- `strict: true` enables strict type checking, including strict null checks and safer function types.
- `noUnusedLocals` and `noUnusedParameters` catch declarations that are not used.
- `jsx: "react-jsx"` enables React's automatic JSX runtime.
- `moduleResolution: "bundler"` matches how Vite resolves application imports.
- `types: ["vite/client"]` provides Vite client types, including `import.meta.env`.
- `verbatimModuleSyntax: true` makes the distinction between type imports and runtime imports explicit.
- `erasableSyntaxOnly: true` favors TypeScript syntax that disappears during compilation, such as interfaces and type aliases, rather than syntax that needs a runtime transform.
- `noEmit: true` lets TypeScript check the source without generating JavaScript; Vite handles bundling.

TypeScript checks code before it runs. It does not validate values received at runtime, such as a response from an API or a value read from storage.

## 1. Describe data with interfaces and type aliases

Use an `interface` to describe the fields of an object. For example, [`src/types/profileT.ts`](./src/types/profileT.ts) defines what a `Profile` contains:

```ts
export interface Profile {
  name: string;
  role: string;
  about: string[];
  resumeUrl?: string;
}
```

An optional property uses `?`. Here, `resumeUrl` may be absent; if present, it must be a string. This differs from a required property whose value can explicitly be missing:

```ts
resumeUrl: string | undefined;
```

Use a `type` alias for a union of allowed values. [`src/types/projectT.ts`](./src/types/projectT.ts) restricts project categories and statuses:

```ts
export type ProjectCategory =
  | "Website"
  | "Web Application"
  | "AI Application"
  | "Other";

export type ProjectStatus = "completed" | "in-progress";
```

These are **string literal unions**: a value can be a string, but only one of the listed strings is accepted. They make misspellings and unsupported values detectable at build time. The project uses unions rather than TypeScript `enum`s, which also fits its `erasableSyntaxOnly` setting.

Types can be composed. A field can refer to another interface, and arrays state which item type they contain:

```ts
interface ProjectImage {
  src: string;
  alt: string;
}

interface Project {
  category: ProjectCategory;
  features: string[];
  image?: ProjectImage;
}
```

This is the pattern used for optional nested images, optional links, and arrays of features in the project's `Project` model.

## 2. Type the data at its source

The files in `src/data/` export content with explicit model annotations. For example:

```ts
export const projects: Project[] = [
  // Each object must satisfy the Project interface.
];
```

`Project[]` means “an array of `Project` values.” The annotation checks each entry where the data is declared, instead of waiting for a component to fail when it reads a missing or incorrectly typed field. The profile, skill, experience, and education data use the same approach.

The type barrel in [`src/types/index.ts`](./src/types/index.ts) gives consumers a convenient import path:

```ts
import type { Project, ProjectCategory } from "../types";
```

## 3. Type-safe React component props

A props interface describes the inputs a component accepts. [`src/components/ProjectCard.tsx`](./src/components/ProjectCard.tsx) receives a `Project` and a callback:

```ts
interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}
```

The callback type says it accepts one `Project` and does not return a useful value. This lets TypeScript check both the component call site and the handler passed into it.

For content nested between JSX tags, use React's `ReactNode` type. [`src/components/Reveal.tsx`](./src/components/Reveal.tsx) uses it for `children`:

```ts
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
}
```

React component return types are inferred from the JSX, so the components generally do not need an explicit `React.FC` annotation.

### Extend native HTML props

Reusable controls can accept standard browser attributes as well as their own props. [`src/components/ui/Button.tsx`](./src/components/ui/Button.tsx) extends React's button attributes:

```ts
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}
```

This inherits props such as `disabled`, `onClick`, and `aria-label`. The component can forward the remaining native props to its `<button>` using `...props`. The generic argument, `HTMLButtonElement`, ties the attributes to the correct element. The same pattern appears with anchor attributes, div attributes, and span attributes in other UI components.

Optional props commonly have defaults in the function's destructuring:

```tsx
function Button({ variant = "primary", ...props }: ButtonProps) {
  // variant is defined here unless a caller provides another allowed value.
}
```

## 4. Use unions to model state and narrow values

[`src/sections/Contact.tsx`](./src/sections/Contact.tsx) models the form's status as a finite set:

```ts
type FormStatus = "idle" | "loading" | "success" | "error";
```

The status cannot accidentally become an unrelated string. Comparisons such as `status === "loading"` narrow it to that specific option inside the branch.

Union types are useful for values that can be different things at different times. In [`src/sections/Projects.tsx`](./src/sections/Projects.tsx), the selected project is either a `Project` or `null`:

```ts
const [selectedProject, setSelectedProject] = useState<Project | null>(null);
```

The `null` case represents “no project selected.” Code must account for it before reading project fields. The dialog does this with conditional rendering (`project && ...`), while its effect checks `project` before opening the dialog.

The `ProjectStatus` union is also narrowed by comparing against `"completed"` before choosing the display label.

## 5. Type React state and hooks

`useState` is generic: `useState<T>(initialValue)` creates state of type `T`.

```ts
const [status, setStatus] = useState<FormStatus>("idle");
const [selectedProject, setSelectedProject] = useState<Project | null>(null);
```

When a state type is clear from its initial value, TypeScript can infer it:

```ts
const [isMenuOpen, setIsMenuOpen] = useState(false); // boolean
```

Use the functional setter form when the next value depends on the previous value. [`src/hooks/useTheme.ts`](./src/hooks/useTheme.ts) uses this to toggle themes:

```ts
setTheme((currentTheme) =>
  currentTheme === "dark" ? "light" : "dark",
);
```

The previous value is typed as `Theme`, and the return value must also be a valid `Theme`.

`useRef` is generic too. The dialog ref in [`src/components/ProjectDetailsDialog.tsx`](./src/components/ProjectDetailsDialog.tsx) points to an HTML dialog element:

```ts
const dialogRef = useRef<HTMLDialogElement>(null);
```

Refs created with `null` can remain null before the element mounts. Check the value before using it:

```ts
const dialog = dialogRef.current;
if (!dialog) return;
dialog.showModal();
```

The `useEffect` hooks in this project also demonstrate cleanup functions and dependency arrays. React's hook types infer the effect and cleanup signatures.

[`src/components/Navbar.tsx`](./src/components/Navbar.tsx) uses `useMemo` to derive section IDs from navigation data. Its result type is inferred from the mapped array; the empty dependency list tells React the calculation does not depend on changing component values.

## 6. Type browser and React events

Event types can be parameterized with the element that emitted the event. The contact form's change handler accepts input and textarea events:

```ts
function handleChange(
  event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
) {
  const { name, value } = event.target;
}
```

The `|` means either element is accepted, and both provide the `name` and `value` properties used here. The form submit handler uses `React.SubmitEvent<HTMLFormElement>`. For dialog clicks, the project imports `MouseEvent` as a type and specializes it to `HTMLDialogElement`.

Typing the event gives the handler accurate access to `target`, `currentTarget`, and event methods such as `preventDefault()`, without resorting to `any`.

The browser's DOM library also supplies types for APIs such as `IntersectionObserverInit` in [`src/hooks/useScrollSpy.ts`](./src/hooks/useScrollSpy.ts). These types let options passed to browser APIs be checked just like application data.

## 7. Type-safe derived data and lookup tables

The project derives filtered lists from the typed project array using methods such as `map`, `filter`, and `flatMap`. Their callback arguments and results are inferred from the source array:

```ts
const featuredProjects = projects.filter((project) => project.featured);
```

When state should be constrained to project categories plus the `"All"` option, the code combines a literal with an imported union:

```ts
type CategoryFilter = "All" | ProjectCategory;
```

Reusable style maps use the `Record<Keys, Value>` utility type. For example:

```ts
type ButtonVariant = "primary" | "secondary" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary: "...",
  secondary: "...",
  ghost: "...",
};
```

`Record<ButtonVariant, string>` requires a string value for every allowed variant. Adding a new variant without adding a matching map entry causes a type error.

The `Social` interface also uses [`IconType`](./src/types/socialT.ts), a type imported from React Icons, for its icon component. This is an example of using a library's exported type rather than loosely typing a component as `any`.

## 8. Separate type imports from runtime imports

Types are erased from the generated JavaScript, while values such as React hooks, icons, and data are runtime imports. With `verbatimModuleSyntax`, use `import type` for symbols used only as types:

```ts
import type { Project } from "../types";
import { projects } from "../data/projects";
```

The type barrel uses `export type` for the same reason. This makes the runtime/type boundary explicit and avoids emitting imports for type-only symbols.

## 9. Vite environment types and asynchronous code

Vite provides the `import.meta.env` type through `vite/client`. The contact form reads `VITE_FORMSPREE_ENDPOINT` from that object:

```ts
const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
if (!endpoint) {
  throw new Error("Form endpoint is missing");
}
```

Environment values are strings and can be absent, so the guard handles the missing case before `fetch` uses the endpoint. A `VITE_` variable is included in client-side code; it is not a place for secrets.

An `async` function returns a `Promise`. `await fetch(...)` gives a typed `Response`, whose `ok` property can be checked before reporting success. TypeScript does not automatically validate the response body; validate or parse external data before treating it as a trusted application model.

In strict TypeScript, a value caught by `catch` should be treated as potentially unknown. If code needs to read an error message, narrow it first:

```ts
catch (error) {
  const message =
    error instanceof Error ? error.message : "Unexpected error";
}
```

## 10. Nullability and assertions

Strict null checking is useful at DOM boundaries. In [`src/main.tsx`](./src/main.tsx), the root element is retrieved with `document.getElementById("root")!`. The `!` is a **non-null assertion**: it tells TypeScript to assume the result is not null, but it does not add a runtime check.

For a reusable or failure-safe entry point, check the result instead:

```ts
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root was not found");
}
```

Prefer guards when absence is possible. The project also uses optional chaining (`dialogRef.current?.close()`) and nullish coalescing (`sectionIds[0] ?? ""`) to safely handle missing values.

## Learning exercises

These extend patterns already in the project:

1. **Constrain form field names:** In `Contact.tsx`, use `keyof ContactFormData` for the event field name and a small typed update helper so only known form keys can be updated.
2. **Practice `satisfies`:** Try declaring the project data with `satisfies Project[]` to check its shape while retaining more specific inferred types.
3. **Create a generic helper:** Write a `findById<T extends { id: string }>` helper that accepts a typed list and returns `T | undefined`.
4. **Model state as a discriminated union:** Replace the separate contact status and form data with a union whose `status` property identifies which state fields are available.
5. **Validate external data at runtime:** If projects later come from a JSON file or API, add a runtime schema validator; a TypeScript interface alone cannot check untrusted data.
6. **Practice exhaustive handling:** Add a `switch` over a union and a `never` check so the compiler flags a newly added option that is not handled.

## Source map

- Data contracts: [`src/types/`](./src/types/)
- Typed data examples: [`src/data/`](./src/data/)
- Form events, async code, and union state: [`src/sections/Contact.tsx`](./src/sections/Contact.tsx)
- Derived data and typed callbacks: [`src/sections/Projects.tsx`](./src/sections/Projects.tsx)
- Reusable native element props: [`src/components/ui/`](./src/components/ui/)
- Refs and typed DOM events: [`src/components/ProjectDetailsDialog.tsx`](./src/components/ProjectDetailsDialog.tsx)
- Compiler settings: [`tsconfig.app.json`](./tsconfig.app.json)
