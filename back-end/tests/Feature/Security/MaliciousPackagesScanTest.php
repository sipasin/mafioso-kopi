<?php

namespace Tests\Feature\Security;

use Tests\TestCase;

class MaliciousPackagesScanTest extends TestCase
{
    private array $bannedPackages = [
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

    public function test_no_banned_malicious_packages_in_frontend_manifest(): void
    {
        $packageJsonPath = base_path('../front-end/package.json');
        if (file_exists($packageJsonPath)) {
            $content = file_get_contents($packageJsonPath);
            $json = json_decode($content, true) ?: [];

            $deps = array_merge(
                array_keys($json['dependencies'] ?? []),
                array_keys($json['devDependencies'] ?? [])
            );

            foreach ($this->bannedPackages as $banned) {
                $this->assertNotContains(
                    $banned,
                    $deps,
                    "Security violation: Banned package [{$banned}] detected in frontend package.json"
                );
            }
        } else {
            $this->markTestSkipped('Frontend package.json not found.');
        }
    }

    public function test_no_banned_malicious_packages_in_lockfile(): void
    {
        $packageLockPath = base_path('../front-end/package-lock.json');
        if (file_exists($packageLockPath)) {
            $content = file_get_contents($packageLockPath);
            $json = json_decode($content, true) ?: [];

            $packages = array_keys($json['packages'] ?? []);

            foreach ($this->bannedPackages as $banned) {
                $needle = 'node_modules/' . $banned;
                $this->assertNotContains(
                    $needle,
                    $packages,
                    "Security violation: Banned package [{$banned}] found in package-lock.json"
                );
            }
        }
    }
}
