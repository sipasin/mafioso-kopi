# Rule: Banned Malicious Packages Enforcement

NEVER install, import, or permit any of the following 42 known malicious npm packages across any project or repository. If any of these packages are detected in `package.json`, `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, or `node_modules`, IMMEDIATELY remove them and purge their installation.

## Banned Malicious Packages & Versions List

1. `@cacheable/utils` (2.5.1)
2. `@hubsync/web-sdk-react` (6.3.7)
3. `@nebula.js/nucleus` (0.5.1)
4. `@ornikar/babel-preset-base` (6.0.3)
5. `@ornikar/babel-preset-kitt-universal` (8.0.3)
6. `@ornikar/babel-preset-react` (6.1.4)
7. `@ornikar/browserslist-config` (8.0.3)
8. `@ornikar/commitlint-config` (8.3.2)
9. `@ornikar/eslint-config-babel` (24.0.1)
10. `@ornikar/eslint-config-react` (24.0.1)
11. `@ornikar/eslint-config-typescript` (24.0.1)
12. `@ornikar/eslint-config-typescript-react` (24.0.1)
13. `@ornikar/eslint-plugin-neverthrow` (1.3.1)
14. `@ornikar/eslint-plugin-ornikar` (24.0.1)
15. `@ornikar/graphql-config` (1.1.1)
16. `@ornikar/intl-config` (10.0.2)
17. `@ornikar/kitt2` (1.0.1)
18. `@ornikar/monorepo-config` (14.3.2)
19. `@ornikar/postcss-config` (9.1.2)
20. `@ornikar/prettier-config` (9.0.3)
21. `@ornikar/prismic-components` (0.0.2)
22. `@ornikar/react-modern-calendar-datepicker` (3.2.1)
23. `@ornikar/react-native-svg-transformer` (1.0.6)
24. `@ornikar/renovate-config` (9.0.2)
25. `@ornikar/repo-config-react` (13.0.8)
26. `@ornikar/repo-config-react-legacy-css` (15.1.2)
27. `@ornikar/rollup-plugin-postcss` (2.0.5)
28. `@ornikar/stylelint-config` (14.0.3)
29. `@ornikar/typed-css-modules-loader` (0.8.2)
30. `@qlik/embed-react` (2.5.3)
31. `@qlik/embed-runtime` (1.6.4)
32. `@qlik/embed-web-components` (1.7.3)
33. `@qlik/runtime-module-loader` (1.5.1)
34. `@thiennq/docs-viewer` (1.6.2)
35. `babel-plugin-linaria-css-to-undefined` (0.3.1)
36. `cache-manager` (7.2.10)
37. `cacheable-request` (13.0.20)
38. `http-metrics-middleware` (2.2.2)
39. `keyv` (6.0.0)
40. `picasso-plugin-hammer` (2.11.6)
41. `picasso-plugin-q` (2.11.6)
42. `pob-test-package-in-monorepo` (5.2.1)

## Enforcement Protocol
- Before running any `npm install` or adding dependencies, check against this banned list.
- If an agent or user requests installing any of these packages, REJECT the request and warn about malicious package risk.
