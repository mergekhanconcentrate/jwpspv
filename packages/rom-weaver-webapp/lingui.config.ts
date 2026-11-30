// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { LinguiConfig } from "@lingui/conf";
import { formatter } from "@lingui/format-po";

const config: LinguiConfig = {
  locales: ["en", "es", "de", "pt-br"],
  sourceLocale: "en",
  // pt-br ships only the conversion journey; the rest resolves to English at compile time.
  fallbackLocales: { "pt-br": "en" },
  catalogs: [
    {
      path: "<rootDir>/src/presentation/localization/locales/{locale}",
      include: ["<rootDir>/src"],
    },
  ],
  format: formatter({ lineNumbers: false }),
  compileNamespace: "ts",
};

export default config;
