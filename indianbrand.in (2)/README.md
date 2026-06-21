# 🇮🇳 IndianBrand.in — The Swadeshi Heritage Marketplace (Next.js Edition)

A high-fidelity, premium enterprise marketplace connecting nationwide buyers with elite Indian manufacturers, traditional weavers, and certified loom clusters. Designed to celebrate and showcase India's rich, diverse cultural tapestry, traditional costumes, vibrant foods, and time-honored crafts. This application has been fully upgraded to **Next.js** using the App Router structure to facilitate modern server-side compilation, optimal performance, and professional presentation.

---

## 🌍 Live Applications
Access the live deploys of the platform instantly below:

*   **⚡ [Production Preview / Shared App](https://ais-pre-llqs37gyx43twj626dycff-990461044288.asia-southeast1.run.app)**  
    *Explore the stable public build with lightning-fast routing and complete responsive UI components.*
*   **🛠️ [Active Development Sandbox](https://ais-dev-llqs37gyx43twj626dycff-990461044288.asia-southeast1.run.app)**  
    *Access the direct live-updating development sandbox to verify hotfixes and immediate feature deployments.*

---

## 🎨 Cultural & Aesthetic Highlights

IndianBrand.in is crafted to reflect the authentic soul of India, blending premium modern usability with legendary traditional artwork:

1.  **🌸 Festivity Marigold Garland Border (`MarigoldGarland`):**  
    A flowing, animated golden banner featuring beautiful orange marigold flowers (*Genda Phool*), glowing yellow blossoms, and auspicious fresh green mango leaves (*Toran*) draped symmetrically across the header navigation.
2.  **✨ Ornamental Divider Motifs (`TraditionalOrnamentalDivider`):**  
    Intricate, elegant geometric divider graphics utilizing the traditional Indian mandala (*𑁍*) and glowing stardust particles (*✨*) to seamlessly partition sectors, categories, and banners.
3.  **📸 Premium Mixed Cultural Canvas:**  
    Our landing hero backdrop uses a stunning all-in-one immersive cultural masterpiece depicting historical looms, classical handiworks, traditional colorful clothing, and standard spice bazaars, beautifully filtered into an ambient saffron and cobalt midnight twilight overlay that guarantees complete contrast readability.
4.  **🟠 Royal Saffron & Earthy Accents:**  
    Meticulous implementation of high-end card borders (`#f28500`) with glowing hover states, linear card gradients, and beautiful traditional gold badges highlighting certified authenticity markers.

---

## ⚙️ Core Platform Features

*   **🛍️ Customer Hub:**  
    *   Stateful product filters: Search, category grids, dynamic price range sliders, and active ratings.
    *   One-click Swadeshi checkout, secure UPI simulation, and personalized loyalty points dashboard (+350 points welcome bonus).
    *   State-synchronized Wishlist and operational Shopping Cart.
*   **🎋 Heritage Categories:**  
    *   Direct browsing of *Handloom Sarees*, *Chanderi Woodworks*, *Organic Ayurvedic Spices*, *Traditional Clay Pottery*, and *Swadeshi Consumer Electronics*.
*   **🧑‍💼 Multi-Role Dashboards:**  
    *   Toggle between **Customer**, **Seller**, and **Admin** instantly.
    *   **Seller Portal (`seller-dash`):** Full stock catalog manager, orders tracking, revenue metrics, and custom addition forms.
    *   **Admin Control Grid (`admin-dash`):** System verification queues, seller approval toggles, performance graphs, and system auditing logs.
*   **🔒 Full State Retention:**  
    *   Powered by a synchronized centralized Zustand engine for swift login/logout actions, user metadata injection, and realistic order histories.

---

## 🚀 Technical Stack & Local Installation

### Enterprise Tech Matrix
*   **Core Architecture:** **Next.js & React 19** (App Router routing structures under `src/app`)
*   **Frontend & Styles:** **Tailwind CSS v4** with dynamic **PostCSS processing**
*   **Motion Framework:** **Framer Motion** (`motion/react`)
*   **State Management:** **Zustand** central state engine
*   **Type Safety:** 100% Strict Type Safety via **TypeScript ES2022**

### Next.js Integration Highlights
Our migration preserves state management integrity via Next.js Dynamic Client Boundaries:
*   Root components use **`next/dynamic` with SSR disabled** (`{ ssr: false }`) to elegantly integrate the Zustand store and prevent hydration mismatches from client local states.
*   PostCSS configurations integrate `@tailwindcss/postcss` for lightning-fast compilation of Tailwind v4 utility values directly in the Next compiler.

### Instructions for Local Workspace

To run this marketplace on your local machine, run the following workflow:

```bash
# 1. Clone or download the repository
# 2. Install all node packages & standard libraries
npm install

# 3. Spin up the development server
npm run dev
```

The application will launch on your local host at `http://localhost:3000`.

---

*Made with dedication in celebration of sovereign Indian Craftsmanship & Swadeshi Enterprise.* 🧡🤍💚
