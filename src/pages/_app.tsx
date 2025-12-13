import "npx create-next-app@latest admin_panel --typescript --eslint --tailwind --src-dir --app --import-alias @/styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
