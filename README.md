# Recipe Snap 📸🍲

Recipe Snap is a web application that generates a recipe from an uploaded image of a food dish. Simply upload a photo, and our AI chef, powered by the Google Gemini API, will identify the dish and provide you with a detailed recipe, including ingredients and step-by-step instructions.

## ✨ Features

-   **Image-to-Recipe:** Upload any image of a food dish to get a complete recipe.
-   **Detailed Recipes:** Includes dish name, description, prep time, cook time, servings, ingredients, and instructions.
-   **Interactive UI:** A clean, responsive, and user-friendly interface.
-   **State Management:** Clear loading and error states for a smooth user experience.
-   **Built with Modern Tech:** Leverages React, Vite, TypeScript, and Tailwind CSS for a fast and maintainable codebase.

## 🛠️ Tech Stack

-   **Frontend:** [React](https://reactjs.org/) (with TypeScript)
-   **Build Tool:** [Vite](https://vitejs.dev/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **AI Model:** [Google Gemini API](https://ai.google.dev/) (`@google/genai`)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   **Node.js:** You'll need Node.js installed. We recommend using version 18.x or later. You can download it from [nodejs.org](https://nodejs.org/).
-   **Package Manager:** This guide uses `npm`, which is included with Node.js.
-   **Google Gemini API Key:** You need an API key to use the Gemini API. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Local Installation Guide

1.  **Create a New Vite Project**

    Open your terminal and run the following command to create a new React project with TypeScript.

    ```bash
    npm create vite@latest recipe-snap -- --template react-ts
    ```

2.  **Navigate to Project Directory**

    ```bash
    cd recipe-snap
    ```

3.  **Install Dependencies**

    Install the necessary packages for the project.

    ```bash
    npm install
    npm install @google/genai
    ```

4.  **Set Up Tailwind CSS**

    Install Tailwind CSS and its peer dependencies, then generate your `tailwind.config.js` and `postcss.config.js` files.

    ```bash
    npm install -D tailwindcss postcss autoprefixer
    npx tailwindcss init -p
    ```

    Next, configure your template paths by replacing the content in `tailwind.config.js` with the following:

    ```js
    /** @type {import('tailwindcss').Config} */
    export default {
      content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
      ],
      theme: {
        extend: {},
      },
      plugins: [],
    }
    ```

    Finally, add the Tailwind directives to your main CSS file. Create a file at `./src/index.css` and add this content:
    
    ```css
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
    ```
    
    Make sure to import this CSS file in your main entrypoint (`./src/main.tsx` or similar).

5.  **Replace Project Files**

    Now, replace the boilerplate code from Vite with the files from this project. You will need to create/replace the files in the appropriate directories.
    -   Copy `index.html` to the root of your `recipe-snap` folder.
    -   Create a `src` folder (if it doesn't exist) and place all the `.tsx` and `.ts` files inside it. Create sub-folders like `components` and `services` as needed to match the project structure.

6.  **Set Up Environment Variables**

    Create a file named `.env` in the root of your project directory (`recipe-snap/.env`). This file will store your API key securely.

    **Important:** Do not commit this file to version control.

    Add your Gemini API key to the `.env` file like this:

    ```
    VITE_API_KEY=YOUR_GEMINI_API_KEY_HERE
    ```

    Replace `YOUR_GEMINI_API_KEY_HERE` with the actual key you obtained from Google AI Studio. The `VITE_` prefix is essential for Vite to expose the variable to your client-side code.

7.  **Run the Application**

    You're all set! Run the development server with this command:

    ```bash
    npm run dev
    ```

    Your application should now be running at `http://localhost:5173`. Open this URL in your browser to see Recipe Snap in action.

## 🏗️ How It Was Built: A Code Walkthrough

This section provides a high-level overview of the application's architecture.

### 1. Project Structure

The project follows a standard React component-based structure:

```
/
├── public/
├── src/
│   ├── components/       # Reusable React components
│   │   ├── ErrorState.tsx
│   │   ├── Header.tsx
│   │   ├── ImageUploader.tsx
│   │   ├── InitialState.tsx
│   │   ├── LoadingState.tsx
│   │   └── RecipeDisplay.tsx
│   ├── services/         # API interaction logic
│   │   └── geminiService.ts
│   ├── App.tsx           # Main application component
│   ├── index.css         # Tailwind CSS directives
│   ├── index.tsx         # Application entry point
│   └── types.ts          # TypeScript type definitions
├── .env                  # Environment variables (API key)
├── index.html            # Main HTML file
└── package.json          # Project dependencies and scripts
```

### 2. State Management (`App.tsx`)

The core logic resides in `App.tsx`. It uses React hooks (`useState`, `useCallback`) to manage the application's state. An `AppState` enum (`INITIAL`, `LOADING`, `SUCCESS`, `ERROR`) controls what the user sees at each step of the process, making the UI flow predictable and easy to manage.

### 3. Gemini API Service (`services/geminiService.ts`)

This file is the bridge to the Google Gemini API.
-   It initializes the `GoogleGenAI` client using the API key from the environment variables.
-   The `getRecipeFromImage` function takes a base64-encoded image and its MIME type as input.
-   It uses `ai.models.generateContent` with a multi-part prompt: one part for the image data and another for the text instructions.
-   Crucially, it defines a `responseSchema` and sets `responseMimeType: "application/json"`. This tells the Gemini model to return a structured JSON object that matches our `Recipe` type, eliminating the need for complex string parsing and making the response highly reliable.

### 4. Component Breakdown

-   **`InitialState.tsx`**: The welcome screen, prompting the user to upload an image.
-   **`ImageUploader.tsx`**: Appears after an image is selected, showing a preview and the "Generate Recipe" button.
-   **`LoadingState.tsx`**: Provides visual feedback while the API call is in progress, displaying the image with an overlay and a series of engaging loading messages.
-   **`RecipeDisplay.tsx`**: Renders the final recipe in a clean, organized, and easy-to-read format.
-   **`ErrorState.tsx`**: A fallback component that displays a helpful error message if the API call fails, allowing the user to try again.
