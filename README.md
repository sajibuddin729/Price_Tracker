# PriceRadar AI 🚀

**Know If You're Paying Too Much.**

PriceRadar AI is a cutting-edge, AI-powered price tracking and deal analysis platform. It helps users save money by tracking products across multiple global stores, detecting fake discounts, and predicting future price drops using advanced AI.

![PriceRadar Banner](https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=400&fit=crop)

## 🌟 Key Features

-   **Multi-Store Tracking**: Real-time integration with Amazon, eBay, AliExpress, Daraz (BD), and more.
-   **AI Verdict Assistant**: Get an instant "BUY", "WAIT", or "OK" signal powered by OpenAI GPT-4o-mini.
-   **Fake Discount Detection**: Our AI analyzes historical price patterns to identify if a "sale" is genuine or just an inflated original price.
-   **Price History Visualization**: Detailed charts showing price fluctuations over time.
-   **Floating AI Chat**: A persistent shopping assistant that answers questions about products and deals.
-   **Automatic Deal Alerts**: Highlights the best deals across categories like Electronics, Fashion, Gaming, and more.

## 🛠️ Tech Stack

-   **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS.
-   **UI Components**: shadcn/ui, Lucide React, Radix UI.
-   **AI Engine**: Vercel AI SDK, OpenAI (GPT-4o-mini).
-   **Styling**: Modern, responsive design with dark/light mode support.
-   **Data Management**: Mocked internal database for high performance with real-time API simulation for external products.

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   `pnpm` (Recommended) or `npm`
-   An OpenAI API Key

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/Price_tracker.git
    cd Price_tracker
    ```

2.  Set up environment variables:
    Create a `.env` file in the root directory (already managed by our setup script):
    ```env
    OPENAI_API_KEY=your_openai_api_key_here
    ```

### Running the Project

The easiest way to run the project is using the custom execution script:

```bash
./run_all.sh
```

This script will:
- Check for `pnpm`.
- Clean up any processes running on port 3000.
- Install dependencies if `node_modules` is missing.
- Start the development server at `http://localhost:3000`.

## 📂 Project Structure

-   `app/`: Next.js App Router (pages and API routes).
-   `components/`: Reusable UI components (shadcn/ui).
-   `lib/`: Core logic, API integrations, and product database.
-   `public/`: Static assets (icons, images).
-   `styles/`: Global CSS and theme configurations.

## 👤 Author

-   **Founder & Lead Developer**: **[Sajib Uddin](https://github.com/Sajib-Uddin)**
-   **Idea & Architecture**: This project was conceptualized and entirely developed by Sajib Uddin to solve the problem of online shopping price transparency.

## 🛡️ Security

Sensitive information like API keys are stored in a `.env` file, which is automatically ignored by Git via `.gitignore`. Never commit your `.env` file to version control.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Developed with ❤️ by Sajib Uddin.**
