# The Finishing Hub - WhatsApp Support Bot

This project is a Botpress Agent Development Kit (ADK) chatbot designed to act as a WhatsApp customer support representative for **The Finishing Hub**, a premium finishing products and supplies business in Kenya.

## Bot Logic & Architecture

### 1. **Knowledge Base (`src/knowledge`)**
The bot employs a Retrieval-Augmented Generation (RAG) approach to answer customer queries.
- **Data Source**: Website content crawled from `https://the-finishing-hub.vercel.app/` and its `/products` page.
- **Repository**: All product info, pricing, and business details are compiled in `src/knowledge/business-info.md`.
- **Definition**: Configured in `src/knowledge/docs.ts`, which grabs all Markdown/PDF/Text files in the directory and indexes them for semantic search.

### 2. **WhatsApp Integration (`agent.config.ts`)**
- Integrated the `@botpress/whatsapp` channel to properly interface with the WhatsApp Business Platform.
- Users message the WhatsApp number, which routes the conversations into the bot's standard Conversation listener.

### 3. **Conversational Engine (`src/conversations/index.ts`)**
- Listens to all wildcard channels (`*`), catching all valid WhatsApp traffic.
- Leverages the `execute()` utility combined with the `DocsKB` Knowledge Base.
- Provides specific prompt instructions to format answers properly for typical WhatsApp messaging scenarios:
  - Formats like **bolding** prices and adding easy-to-read line breaks.
  - Hard constraint: Do not invent answers. Always rely strictly on the `business-info.md` catalog.
  - Gives standard fallback procedures handling human escalations to contact "+254 728 373 790" or "info@thefinishinghub.co.ke".

## Quick Start Development

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Sync the Knowledge Base:**
   Once you've made updates directly to `src/knowledge/business-info.md` (for newly added products or changed pricing), sync to update the semantic embeddings:
   ```bash
   adk kb sync
   ```

3. **Start Development Server:**
   ```bash
   adk dev
   ```
   *Note: In the developer studio, configure your WhatsApp credentials to properly link with your real application!*

## Deployment

To deploy a production-ready model onto Botpress Cloud:
```bash
adk deploy
```

## Adding New Products
Simply append the new product line items, pricing in KES, and descriptions directly into `src/knowledge/business-info.md`, then run `adk kb sync`!
