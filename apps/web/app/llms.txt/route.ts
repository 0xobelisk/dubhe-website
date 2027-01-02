const LLMS_TXT = `# Dubhe Engine

> Open-source real-time Move engine and developer stack for Sui, Obelisk Chain, and AI-native programmable worlds, built by Obelisk Labs. Define a schema once to generate Move smart contracts and TypeScript SDK types, run high-frequency rooms and agent loops in Ephemeral Move Channels, and settle verifiable receipts back to Sui or Obelisk Chain.

Dubhe powers onchain applications, real-time multiplayer rooms, and verifiable AI agent actions across Move networks. The canonical website is hosted at https://dubhe.obelisk.build (supporting 22 locales; full URL index at https://dubhe.obelisk.build/sitemap.xml).

## Core Products

- [Dubhe Engine](https://dubhe.obelisk.build/en/engine): Schema-driven Move code generator, three-tier storage framework, ECS client, and TypeScript SDK (\`pnpm create dubhe\`).
- [Dubhe Channel (Architecture Preview)](https://dubhe.obelisk.build/en/channel): Ephemeral Move execution channel for millisecond multiplayer rooms and AI agent loops using allowlisted Move bytecode, session keys, and deterministic settlement receipts compatible with Sui and Obelisk Chain.
- [Dubhe Wallet Overview](https://dubhe.obelisk.build/en/wallet): Non-custodial Sui web wallet guide covering scoped session permissions, time-limited access, and recovery.
- [Dubhe Wallet App](https://wallet.dubhe.obelisk.build): Live self-custodial web wallet for connecting to Sui apps, reviewing permissions, and approving transactions.

## Documentation & Source Code

- [Dubhe Documentation](https://dubhe.mintlify.app/): Official technical documentation, architecture guides, and Move/TypeScript API references.
- [Quickstart Guide](https://dubhe.mintlify.app/quickstart): Scaffold and deploy a Move application in minutes with \`pnpm create dubhe\`.
- [GitHub Repository](https://github.com/0xobelisk/dubhe): Open-source Dubhe monorepo, CLI, Move frameworks, and SDKs.
- [Code Examples](https://github.com/0xobelisk/dubhe/tree/main/examples): Reference Move contracts and client applications built with Dubhe.

## Obelisk Ecosystem & Infrastructure

- [Obelisk Labs & Cloud](https://obelisk.build): Parent organization, managed infrastructure, and [Indexer Lab](https://obelisk.build/dashboard/organization/indexer-lab) for project-level Sui indexing (Obelisk Cloud sign-in required).
- [Obelisk Scan](https://scan.obelisk.build): Sui and Obelisk ecosystem explorer for inspecting transactions, Move objects, and settlement receipts.
- [Numeron World](https://numeron.world): Games, interactive media, and shared-world IP built on Dubhe and Sui.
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
