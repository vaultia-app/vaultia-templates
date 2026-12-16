# Third-Party Notices

The Base UI React kit (`src/frontend/base-ui-react-kit`) contains code from third-party projects. Their copyright and license notices are reproduced below, as their licenses require. Vaultia's own code is under the MIT License in `LICENSE`.

Keep this file, and `LICENSE`, with every copy of the kit, including a copy placed in a project as `packages/ui`.

## shadcn/ui

- Source: https://github.com/shadcn-ui/ui
- License: MIT

Many components are adapted from shadcn/ui components (their Base UI and New York variants), and the default color theme follows the shadcn/ui Neutral palette. Files that contain adapted code:

- `src/frontend/base-ui-react-kit/src/components/atoms/avatar/avatar.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/badge/badge.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/button/button-group.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/button/button.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/checkbox/checkbox.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/input/input.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/label/label.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/radio-group/radio-group.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/scroll-area/scroll-area.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/separator/separator.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/skeleton/skeleton.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/slider/slider.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/switch/switch.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/textarea/textarea.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/toggle-group/toggle-group.tsx`
- `src/frontend/base-ui-react-kit/src/components/atoms/tooltip/tooltip.tsx`
- `src/frontend/base-ui-react-kit/src/components/molecules/alert/alert.tsx`
- `src/frontend/base-ui-react-kit/src/components/molecules/breadcrumb/breadcrumb.tsx`
- `src/frontend/base-ui-react-kit/src/components/molecules/calendar/calendar.tsx`
- `src/frontend/base-ui-react-kit/src/components/molecules/combobox/combobox.tsx`
- `src/frontend/base-ui-react-kit/src/components/molecules/field/field.tsx`
- `src/frontend/base-ui-react-kit/src/components/molecules/input-group/input-group.tsx`
- `src/frontend/base-ui-react-kit/src/components/molecules/pagination/pagination.tsx`
- `src/frontend/base-ui-react-kit/src/components/molecules/select/select.tsx`
- `src/frontend/base-ui-react-kit/src/components/molecules/sonner/sonner.tsx`
- `src/frontend/base-ui-react-kit/src/components/molecules/tabs/tabs.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/accordion/accordion.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/alert-dialog/alert-dialog.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/card/card.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/chart/chart.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/command/command.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/dialog/dialog.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/dropdown-menu/dropdown-menu.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/empty/empty.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/popover/popover.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/sheet/sheet.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/sidebar/sidebar.tsx`
- `src/frontend/base-ui-react-kit/src/components/organisms/table/table.tsx`

A few small components in `src/frontend/nextjs-turbo-fsd/packages/ui/src/components/` (`input.tsx`, `card.tsx`) follow the same shadcn/ui code.

```text
MIT License

Copyright (c) 2023 shadcn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Package dependencies

The kit's `package.json` lists the packages below. They are not included in this repository: your package manager downloads them, with their own license files, when you install the kit. Licenses as published on the npm registry:

| Package | License |
|---|---|
| `@base-ui/react` | MIT |
| `@base-ui/utils` | MIT |
| `class-variance-authority` | Apache-2.0 |
| `clsx` | MIT |
| `cmdk` | MIT |
| `date-fns` | MIT |
| `lucide-react` | ISC |
| `react-day-picker` | MIT |
| `recharts` | MIT |
| `sonner` | MIT |
| `tailwind-merge` | MIT |
| `vaul` | MIT |

`class-variance-authority` is under the Apache License 2.0, which asks that its `NOTICE` file, if any, travel with redistributed copies of the package.
