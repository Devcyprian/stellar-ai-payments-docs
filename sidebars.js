/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    {
      type: 'category',
      label: 'Getting Started',
      items: ['getting-started/intro', 'getting-started/installation', 'getting-started/quickstart', 'getting-started/faq', 'getting-started/glossary', 'getting-started/architecture'],
    },
    {
      type: 'category',
      label: 'Protocol',
      items: ['protocol/overview', 'protocol/x402', 'protocol/mpp', 'protocol/session-keys', 'protocol/fee-sponsorship'],
    },
    {
      type: 'category',
      label: 'Contracts',
      items: ['contracts/overview', 'contracts/agent-escrow', 'contracts/sponsored-fee-vault', 'contracts/payment-router', 'contracts/shared-types'],
    },
    {
      type: 'category',
      label: 'Integrations',
      items: ['integrations/overview', 'integrations/langchain', 'integrations/openai', 'integrations/claude', 'integrations/express'],
    },
    {
      type: 'category',
      label: 'Stellar Wave',
      items: ['wave/overview', 'wave/contribution-guide', 'wave/branch-model', 'wave/pr-checklist', 'wave/roadmap', 'wave/rewards'],
    },
  ],
};

module.exports = sidebars;
