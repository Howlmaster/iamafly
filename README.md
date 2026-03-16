# 🪰 iamafly

> _Books for the unlucky ones. For everyone who feels like a fly in the wrong room._

A Next.js e-book store where users connect their Ethereum wallet to purchase and read books online.

**Live domain:** [imafly.online](https://imafly.online)

---

## Features

- Browse a curated collection of literary e-books
- Connect wallet via **MetaMask** or **WalletConnect**
- Purchase books with **ETH** on Ethereum mainnet
- Instant access to an online reader after purchase
- Personal library page linked to your wallet address
- Dark hero / light content design
- Fully responsive — mobile, tablet, desktop

---

## Tech Stack

| Layer      | Technology                           |
| ---------- | ------------------------------------ |
| Framework  | Next.js 16 (App Router, Turbopack)   |
| Language   | TypeScript                           |
| Styling    | Tailwind CSS v4                      |
| Wallet     | wagmi v2 + RainbowKit                |
| Blockchain | Ethereum (mainnet + Sepolia testnet) |
| Deployment | Vercel                               |

---

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo>
cd iamafly
npm install --legacy-peer-deps
```

### 2. Environment variables

Copy the example file and fill in your values:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local`:

```env
# Get a free project ID at https://cloud.walletconnect.com
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here

# Your Ethereum wallet address — this is where purchase payments go
NEXT_PUBLIC_TREASURY_ADDRESS=0xYourEthereumAddressHere
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploying to Vercel

1. Push the project to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings:
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
   - `NEXT_PUBLIC_TREASURY_ADDRESS`
4. Set your custom domain `imafly.online` in Vercel → Project → Domains
5. Deploy

---

## Adding Real Books

Book data lives in `lib/books.ts`. Each book has:

- `id` — URL slug
- `title`, `author`, `description`, `longDescription`
- `price` — ETH price string (e.g. `"0.008"`)
- `priceUSD` — display-only USD equivalent
- `genre`, `pages`, `publishedAt`
- `coverGradient` — Tailwind gradient classes for the cover
- `chapters` — array of `{ id, title, content }` objects

To replace with real content, update the `books` array and provide actual chapter text.

---

## Smart Contract (Production Upgrade)

The current MVP records purchases in `localStorage` keyed by wallet address. For a production-grade system, deploy an ERC-1155 or custom smart contract that:

1. Accepts ETH payment per book ID
2. Records ownership on-chain
3. Frontend queries the contract to verify ownership instead of localStorage

---

## License

MIT
