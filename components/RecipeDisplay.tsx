
import React, { useState } from 'react';
import type { Recipe } from '../types';

interface RecipeDisplayProps {
  recipe: Recipe;
  imageUrl: string;
  onReset: () => void;
}

const ClockIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const UserGroupIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const ArrowLeftIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const ClipboardIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const CheckIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

export const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe, imageUrl, onReset }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyRecipe = () => {
    const recipeText = `
--- Dishname ---
${recipe.dishName}

--- Description
${recipe.description}

--- Ingredients ---
${recipe.ingredients.map(ing => `- ${ing}`).join('\n')}

--- Instructions ---
${recipe.instructions.map((step, index) => `${index + 1}. ${step}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(recipeText).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 3000); // Reset after 3 seconds
    }).catch(err => {
        console.error('Failed to copy recipe: ', err);
        alert('Failed to copy recipe. Please try again.');
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="md:h-full h-80">
          <img src={imageUrl} alt={recipe.dishName} className="w-full h-full object-cover" />
        </div>
        <div className="p-6 sm:p-8">
          <h2 className="text-3xl font-extrabold text-primary-600 dark:text-rose-500">{recipe.dishName}</h2>
          <p className="mt-3 text-gray-600 dark:text-gray-300">{recipe.description}</p>
          
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-700 dark:text-gray-200">
            {recipe.prepTime && (
              <div className="flex items-center">
                <ClockIcon className="w-5 h-5 mr-1.5 text-gray-400 dark:text-rose-500" />
                <strong>Prep:</strong><span className="ml-1">{recipe.prepTime}</span>
              </div>
            )}
             {recipe.cookTime && (
              <div className="flex items-center">
                <ClockIcon className="w-5 h-5 mr-1.5 text-gray-400 dark:text-rose-500" />
                <strong>Cook:</strong><span className="ml-1">{recipe.cookTime}</span>
              </div>
            )}
            {recipe.servings && (
              <div className="flex items-center">
                <UserGroupIcon className="w-5 h-5 mr-1.5 text-rose-400 dark:text-rose-500" />
                <strong>Serves:</strong><span className="ml-1">{recipe.servings}</span>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="p-6 sm:p-8 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-gray-800 dark:text-rose-400 mb-4">Ingredients</h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span className="text-gray-600 dark:text-gray-300">{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-gray-800 dark:text-rose-400 mb-4">Instructions</h3>
            <ol className="space-y-4">
              {recipe.instructions.map((step, index) => (
                <li key={index} className="flex">
                  <span className="flex-shrink-0 bg-primary-500 text-white font-bold w-6 h-6 flex items-center justify-center rounded-full mr-4">{index + 1}</span>
                  <span className="text-gray-600 dark:text-gray-300">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <div className="p-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
         <div className="flex flex-col sm:flex-row gap-4">
            <button
                onClick={onReset}
                className="w-full sm:w-auto flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-200 ease-in-out hover:scale-105"
            >
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Lets Try another image
            </button>
             <button
                onClick={handleCopyRecipe}
                disabled={isCopied}
                className={`w-full sm:w-auto flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white transition-all duration-200 ease-in-out hover:scale-105 ${
                  isCopied
                    ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
                    : 'bg-primary-600 hover:bg-primary-700 focus:ring-primary-500'
                } focus:outline-none focus:ring-2 focus:ring-offset-2`}
            >
                {isCopied ? (
                    <>
                        <CheckIcon className="w-5 h-5 mr-2" />
                        Copied!
                    </>
                ) : (
                    <>
                        <ClipboardIcon className="w-5 h-5 mr-2" />
                        Copy Recipe
                    </>
                )}
            </button>
         </div>
      </div>
    </div>
  );
};
