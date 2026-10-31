# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Partnership form and ReniMail

The partnership form uses the documented `ReniProvider` and `useSendEmail` flow from `reni-sdk-react`. It sends each request directly to `hello@fireswitch.tech`.

Create an uncommitted `.env.local` file beside `package.json` before building:

```text
VITE_RENI_TOKEN=your-renimail-token
```

Run `npm run build`, then upload the contents of `dist/` through FileZilla as usual.

> Warning: Vite embeds every `VITE_` value into the browser bundle. This direct SDK approach makes the token available to anyone able to inspect the deployed website. Use a browser-safe, restricted Reni token only; never commit it to the repository. The ReniMail account must also have the FireSwitch sending domain verified.
