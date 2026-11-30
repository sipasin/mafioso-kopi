/**
 * Banned Malicious NPM Package Scanner & Auto-Purger
 */

const fs = require('fs');
const path = require('path');

const BANNED_PACKAGES = [
  '@cacheable/utils',
  '@hubsync/web-sdk-react',
  '@nebula.js/nucleus',
  '@ornikar/babel-preset-base',
  '@ornikar/babel-preset-kitt-universal',
  '@ornikar/babel-preset-react',
  '@ornikar/browserslist-config',
  '@ornikar/commitlint-config',
  '@ornikar/eslint-config-babel',
  '@ornikar/eslint-config-react',
  '@ornikar/eslint-config-typescript',
  '@ornikar/eslint-config-typescript-react',
  '@ornikar/eslint-plugin-neverthrow',
  '@ornikar/eslint-plugin-ornikar',
  '@ornikar/graphql-config',
  '@ornikar/intl-config',
  '@ornikar/kitt2',
  '@ornikar/monorepo-config',
  '@ornikar/postcss-config',
  '@ornikar/prettier-config',
  '@ornikar/prismic-components',
  '@ornikar/react-modern-calendar-datepicker',
  '@ornikar/react-native-svg-transformer',
  '@ornikar/renovate-config',
  '@ornikar/repo-config-react',
  '@ornikar/repo-config-react-legacy-css',
  '@ornikar/rollup-plugin-postcss',
  '@ornikar/stylelint-config',
  '@ornikar/typed-css-modules-loader',
  '@qlik/embed-react',
  '@qlik/embed-runtime',
  '@qlik/embed-web-components',
  '@qlik/runtime-module-loader',
  '@thiennq/docs-viewer',
  'babel-plugin-linaria-css-to-undefined',
  'cache-manager',
  'cacheable-request',
  'http-metrics-middleware',
  'keyv',
  'picasso-plugin-hammer',
  'picasso-plugin-q',
  'pob-test-package-in-monorepo',
];

const ROOT_DIR = path.resolve(__dirname, '..');

console.log('🔍 Scanning workspace for banned malicious packages...\n');

let detectedCount = 0;

function scanPackageJson(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const allDeps = {
    ...content.dependencies,
    ...content.devDependencies,
    ...content.peerDependencies,
    ...content.optionalDependencies,
  };

  BANNED_PACKAGES.forEach((pkg) => {
    if (allDeps[pkg]) {
      console.error(`🚨 MALICIOUS PACKAGE DETECTED in ${path.relative(ROOT_DIR, filePath)}: ${pkg}@${allDeps[pkg]}`);
      detectedCount++;
      // Auto-purge from file
      delete content.dependencies?.[pkg];
      delete content.devDependencies?.[pkg];
      delete content.peerDependencies?.[pkg];
      delete content.optionalDependencies?.[pkg];
      fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf8');
      console.log(`✅ Automatically purged ${pkg} from ${path.relative(ROOT_DIR, filePath)}`);
    }
  });
}

function scanDirectory(dir) {
  const items = fs.readdirSync(dir);
  items.forEach((item) => {
    const fullPath = path.join(dir, item);
    if (item === 'node_modules') {
      BANNED_PACKAGES.forEach((pkg) => {
        const pkgPath = path.join(fullPath, ...pkg.split('/'));
        if (fs.existsSync(pkgPath)) {
          console.error(`🚨 MALICIOUS PACKAGE FOUND IN NODE_MODULES: ${pkgPath}`);
          detectedCount++;
          fs.rmSync(pkgPath, { recursive: true, force: true });
          console.log(`✅ Purged ${pkgPath}`);
        }
      });
    } else if (item === 'package.json') {
      scanPackageJson(fullPath);
    } else if (fs.statSync(fullPath).isDirectory() && !item.startsWith('.') && item !== 'vendor') {
      scanDirectory(fullPath);
    }
  });
}

scanDirectory(ROOT_DIR);

if (detectedCount === 0) {
  console.log('🎉 SCAN CLEAN! No banned malicious packages found in the workspace.\n');
} else {
  console.log(`\n⚠️ Processed ${detectedCount} malicious package instances.\n`);
  process.exit(1);
}
