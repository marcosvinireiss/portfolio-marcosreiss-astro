// src/i18n/utils.ts

/**
 * Utilitário central de internacionalização (i18n) do projeto.
 *
 * Função no projeto:
 * - Define os idiomas suportados, a tipagem global (`Language`) e o idioma padrão (`pt-br`).
 * - Detecta o idioma ativo da requisição a partir da URL (`getLangFromUrl`), permitindo
 *   que cada página ou componente carregue seu próprio dicionário local (ex: `./i18n.ts`)
 *   sem depender de um arquivo de traduções gigante e centralizado.
 *
 * Como usar em páginas e componentes Astro:
 *
 * 1. Detecção de idioma + dicionário local (padrão recomendado):
 * ```astro
 * ---
 * import { getLangFromUrl } from "@/i18n/utils";
 * import { sectionCopy } from "./i18n";
 *
 * const lang = getLangFromUrl(Astro.url) === "en" ? "en" : "pt";
 * const copy = sectionCopy[lang];
 * ---
 *
 * <h2>{copy.title}</h2>
 * ```
 *
 * 2. Usando diretamente o tipo `Language` ou chaves completas (`"pt-br"` | `"en"`):
 * ```astro
 * ---
 * import { getLangFromUrl, type Language } from "@/i18n/utils";
 *
 * interface Props {
 *   lang?: Language;
 * }
 *
 * const { lang = getLangFromUrl(Astro.url) } = Astro.props;
 * const homePath = lang === "en" ? "/en/" : "/";
 * ---
 * ```
 */

export const languages = {
  "pt-br": "Português",
  en: "English",
} as const;

export type Language = keyof typeof languages;

export const defaultLang: Language = "pt-br";

/**
 * Extrai o idioma da URL atual.
 * Retorna `"en"` caso o primeiro segmento da rota seja `/en/...`;
 * caso contrário, assume o idioma padrão (`"pt-br"`).
 */
export function getLangFromUrl(url: URL): Language {
  const [, lang] = url.pathname.split("/");

  if (lang === "en") return "en";

  return defaultLang;
}
