
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { RecipeDisplay } from './components/RecipeDisplay';
import { LoadingState } from './components/LoadingState';
import { InitialState } from './components/InitialState';
import { ErrorState } from './components/ErrorState';
import { getRecipeFromImage } from './services/geminiService';
import type { Recipe } from './types';
import { AppState } from './types';

const LOCAL_STORAGE_KEY = 'recipeSnap_savedRecipe';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INITIAL);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [error, setError] = useState<string | null>(null);

  // On initial load, check for a saved recipe in localStorage
  useEffect(() => {
    try {
      const savedDataJSON = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedDataJSON) {
        const savedData = JSON.parse(savedDataJSON);
        if (savedData.recipe && savedData.imageUrl) {
          setRecipe(savedData.recipe);
          setImageUrl(savedData.imageUrl);
          setAppState(AppState.SUCCESS);
        }
      }
    } catch (err) {
      console.error("Failed to load or parse saved recipe from localStorage.", err);
      // If data is corrupted, clear it
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  }, []); // Empty dependency array ensures this runs only once on mount

  const resetState = () => {
    // Revoke the object URL to avoid memory leaks if it's a blob URL
    if (imageUrl && imageUrl.startsWith('blob:')) {
      URL.revokeObjectURL(imageUrl);
    }
    setAppState(AppState.INITIAL);
    setImageFile(null);
    setImageUrl(null);
    setRecipe(null);
    setError(null);
    // Clear the saved recipe from localStorage
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const handleImageChange = (file: File) => {
    // If there's an existing object URL, revoke it before creating a new one
    if (imageUrl && imageUrl.startsWith('blob:')) {
      URL.revokeObjectURL(imageUrl);
    }
    setImageFile(file);
    setImageUrl(URL.createObjectURL(file));
    setRecipe(null);
    setError(null);
    setAppState(AppState.IMAGE_UPLOADED);
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve((reader.result as string).split(',')[1]);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleGetRecipe = useCallback(async () => {
    if (!imageFile) {
      setError("Please upload an image first.");
      setAppState(AppState.ERROR);
      return;
    }

    setAppState(AppState.LOADING);
    setError(null);

    try {
      const base64Image = await fileToBase64(imageFile);
      const mimeType = imageFile.type;
      const generatedRecipe = await getRecipeFromImage(base64Image, mimeType);
      
      const permanentImageDataUrl = `data:${mimeType};base64,${base64Image}`;

      // Set state with the recipe and the permanent data URL for the image
      setRecipe(generatedRecipe);
      setImageUrl(permanentImageDataUrl);
      setAppState(AppState.SUCCESS);

      // Save the recipe and the permanent image URL to localStorage
      try {
        const dataToSave = JSON.stringify({ recipe: generatedRecipe, imageUrl: permanentImageDataUrl });
        localStorage.setItem(LOCAL_STORAGE_KEY, dataToSave);
      } catch (err) {
        console.error("Failed to save recipe to localStorage.", err);
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred. Please try again.";
      setError(`Failed to generate recipe. ${errorMessage}`);
      setAppState(AppState.ERROR);
    }
  }, [imageFile]);

  const renderContent = () => {
    switch (appState) {
      case AppState.INITIAL:
        // Fix: Corrected typo from `handleImagechange` to `handleImageChange`.
        return <InitialState onImageUpload={handleImageChange} />;
      case AppState.IMAGE_UPLOADED:
        return (
          <ImageUploader
            imageUrl={imageUrl!}
            onGetRecipe={handleGetRecipe}
            onImageChange={handleImageChange}
          />
        );
      case AppState.LOADING:
        return <LoadingState imageUrl={imageUrl!} />;
      case AppState.SUCCESS:
        return recipe && <RecipeDisplay recipe={recipe} imageUrl={imageUrl!} onReset={resetState} />;
      case AppState.ERROR:
        return <ErrorState message={error!} onRetry={resetState} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
