# AGENTS.md — Repository Security Policy & Directives

## ⚠️ BANNED MALICIOUS PACKAGES DIRECTIVE

DO NOT install, import, or permit any of the 42 malicious packages listed below under any circumstances. If found in `package.json`, `package-lock.json`, or `node_modules`, purge them immediately.

### Banned Packages List:
1. `@cacheable/utils`
2. `@hubsync/web-sdk-react`
3. `@nebula.js/nucleus`
4. `@ornikar/babel-preset-base`
5. `@ornikar/babel-preset-kitt-universal`
6. `@ornikar/babel-preset-react`
7. `@ornikar/browserslist-config`
8. `@ornikar/commitlint-config`
9. `@ornikar/eslint-config-babel`
10. `@ornikar/eslint-config-react`
11. `@ornikar/eslint-config-typescript`
12. `@ornikar/eslint-config-typescript-react`
13. `@ornikar/eslint-plugin-neverthrow`
14. `@ornikar/eslint-plugin-ornikar`
15. `@ornikar/graphql-config`
16. `@ornikar/intl-config`
17. `@ornikar/kitt2`
18. `@ornikar/monorepo-config`
19. `@ornikar/postcss-config`
20. `@ornikar/prettier-config`
21. `@ornikar/prismic-components`
22. `@ornikar/react-modern-calendar-datepicker`
23. `@ornikar/react-native-svg-transformer`
24. `@ornikar/renovate-config`
25. `@ornikar/repo-config-react`
26. `@ornikar/repo-config-react-legacy-css`
27. `@ornikar/rollup-plugin-postcss`
28. `@ornikar/stylelint-config`
29. `@ornikar/typed-css-modules-loader`
30. `@qlik/embed-react`
31. `@qlik/embed-runtime`
32. `@qlik/embed-web-components`
33. `@qlik/runtime-module-loader`
34. `@thiennq/docs-viewer`
35. `babel-plugin-linaria-css-to-undefined`
36. `cache-manager`
37. `cacheable-request`
38. `http-metrics-middleware`
39. `keyv`
40. `picasso-plugin-hammer`
41. `picasso-plugin-q`
42. `pob-test-package-in-monorepo`

---

## 🛡️ GENERAL REPOSITORY GUIDELINES

1. **Security First**: Always use Laravel Sanctum, Role Middleware, and Eloquent Prepared Queries.
2. **Database Integrity**: All 25 entities must adhere to `schema.sql` and migration definitions.
3. **No Unsafe Queries**: String interpolation in `DB::select` is strictly forbidden. Use `Eloquent` model methods.
