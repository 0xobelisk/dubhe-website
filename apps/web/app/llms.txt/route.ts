const LLMS_TXT = `# Dubhe Engine

> Open-source real-time Move engine and developer stack for Sui and AI-native programmable worlds, built by Obelisk Labs. Define a schema once to generate Move smart contracts and TypeScript SDK types, sync live multiplayer and agent state over peer-to-peer channels, and leave verifiable onchain records.

Dubhe powers onchain applications, real-time games, and verifiable AI agent actions across Move networks. The canonical website is hosted at https://dubhe.obelisk.build (supporting 22 locales; full URL index at https://dubhe.obelisk.build/sitemap.xml).

## Core Products

- [Dubhe Engine](https://dubhe.obelisk.build/en/engine): Schema-driven Move code generator, contract scaffolding, and TypeScript client SDK (\`pnpm create dubhe\`).
- [Dubhe Channel](https://dubhe.obelisk.build/en/channel): Peer-to-peer state synchronization channels for real-time multiplayer and agent interactions with onchain Move settlement.
- [Dubhe OS](https://dubhe.obelisk.build/en/os): Shared cross-network Move application interface and network adapters across independent Move networks.
- [Dubhe Wallet Overview](https://dubhe.obelisk.build/en/wallet): Non-custodial Sui web wallet guide covering scoped session permissions, time-limited access, and recovery.
- [Dubhe Wallet App](https://wallet.dubhe.obelisk.build): Live web wallet for connecting to Sui apps, reviewing permissions, and approving transactions.

## Documentation & Source Code

- [Dubhe Documentation](https://dubhe.mintlify.app/): Official technical documentation, architecture guides, and Move/TypeScript API references.
- [Quickstart Guide](https://dubhe.mintlify.app/quickstart): Scaffold and deploy a Move application in minutes with \`pnpm create dubhe\`.
- [GitHub Repository](https://github.com/0xobelisk/dubhe): Open-source Dubhe monorepo, CLI, Move frameworks, and SDKs.
- [Code Examples](https://github.com/0xobelisk/dubhe/tree/main/examples): Reference Move contracts and client applications built with Dubhe.

## Obelisk Ecosystem & Infrastructure

- [Obelisk Labs & Cloud](https://obelisk.build): Parent organization, managed infrastructure, and [Indexer Lab](https://obelisk.build/dashboard/organization/indexer-lab) for real-time project-level Sui indexing.
- [Obelisk Scan](https://scan.obelisk.build): Sui and Dubhe ecosystem explorer for inspecting transactions, Move objects, and settlement receipts.
- [Numeron World](https://numeron.world): Games, interactive media, and shared-world IP built on Dubhe and Sui.
- [Dubhe Development Labs](https://dubhe.obelisk.build/en/labs): Move blockchain research and engineering hub.
- [Dubhe Foundation](https://dubhe.obelisk.build/en/foundation): Ecosystem stewardship, governance, and developer support.

## Ecosystem Programs & Resources

- [Grants Program](https://dubhe.obelisk.build/en/grants): Funding for teams building Move infrastructure, games, and AI-agent apps on Dubhe.
- [Incubation Program](https://dubhe.obelisk.build/en/incubation): Technical mentorship and go-to-market support for ecosystem teams.
- [Media Kit](https://dubhe.obelisk.build/en/media-kit): Official Dubhe brand assets, logos, and usage guidelines.
- [Contact](https://dubhe.obelisk.build/en/contact): Technical support, partnerships, and general inquiries (hello@obelisk.build).

## Optional

- [X / Twitter](https://x.com/DubheEngine): Official announcements and release updates.
- [Discord](https://discord.gg/J76zPyGWau): Developer community and technical support.
- [Telegram](https://t.me/dubheengine): Community discussion channel.
- [Sitemap](https://dubhe.obelisk.build/sitemap.xml): Complete localized URL index.
`

const HEADERS = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': 'public, max-age=3600, s-maxage=86400',
} as const

export async function GET() {
  return new Response(LLMS_TXT, {
    status: 200,
    headers: HEADERS,
  })
}

export async function HEAD() {
  return new Response(null, {
    status: 200,
    headers: HEADERS,
  })
}
