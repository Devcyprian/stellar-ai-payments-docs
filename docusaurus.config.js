// @ts-check
const { themes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Stellar AI Payments',
  tagline: 'AI agent payments on Stellar — x402, MPP, Soroban',
  favicon: 'img/favicon.ico',
  url: 'https://devcyprian.github.io',
  baseUrl: '/stellar-ai-payments-docs/',
  organizationName: 'Devcyprian',
  projectName: 'stellar-ai-payments-docs',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  metadata: [{ name: "keywords", content: "stellar, ai, payments, x402, soroban" }],
  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/Devcyprian/stellar-ai-payments-docs/edit/develop/',
        },
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Stellar AI Payments',
        items: [
          { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' },
          { href: 'https://github.com/Devcyprian/stellar-ai-payments-sdk', label: 'SDK', position: 'right' },
          { href: 'https://github.com/Devcyprian/stellar-ai-payments-contracts', label: 'Contracts', position: 'right' },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Repos',
            items: [
              { label: 'SDK', href: 'https://github.com/Devcyprian/stellar-ai-payments-sdk' },
              { label: 'Contracts', href: 'https://github.com/Devcyprian/stellar-ai-payments-contracts' },
              { label: 'Docs', href: 'https://devcyprian.github.io/stellar-ai-payments-docs/' },
              { label: 'Adapters', href: 'https://github.com/Devcyprian/stellar-ai-payments-adapters' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Devcyprian. MIT License.`,
      },
      prism: {
        theme: themes.github,
        darkTheme: themes.dracula,
        additionalLanguages: ['rust', 'toml', 'bash'],
      },
    }),
};

module.exports = config;
