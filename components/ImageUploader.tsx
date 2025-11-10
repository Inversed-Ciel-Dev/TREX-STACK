
import React, { useRef } from 'react';

interface ImageUploaderProps {
  imageUrl: string;
  onGetRecipe: () => void;
  onImageChange: (file: File) => void;
}

const UploadIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

const SparklesIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 01-1.414 1.414L12 6.414l-2.293 2.293a1 1 0 01-1.414-1.414L10 5m0 14l2.293-2.293a1 1 0 011.414 1.414L12 17.586l2.293-2.293a1 1 0 011.414 1.414L14 19m-4-5l2.293-2.293a1 1 0 011.414 1.414L12 13.586l2.293-2.293a1 1 0 011.414 1.414L14 15" />
    </svg>
);


export const ImageUploader: React.FC<ImageUploaderProps> = ({ imageUrl, onGetRecipe, onImageChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageChange(file);
    }
  };

  const handleReplaceImageClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-lg transition-transform transform hover:scale-[1.02]">
      <div className="flex flex-col items-center text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Your Delicious Photo</h2>
        <div className="w-full max-w-md h-80 mb-6 rounded-lg overflow-hidden shadow-inner border border-gray-200 dark:border-gray-700">
          <img src={imageUrl} alt="Uploaded food" className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
             <button
                onClick={handleReplaceImageClick}
                className="w-full sm:w-auto flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-200 ease-in-out"
            >
                <UploadIcon className="w-5 h-5 mr-2" />
                Change Image
            </button>
            <button
                onClick={onGetRecipe}
                className="w-full sm:w-auto flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-200 ease-in-out transform hover:translate-y-[-2px]"
            >
                <SparklesIcon className="w-5 h-5 mr-2"/>
                Generate Recipe
            </button>
        </div>
      </div>
    </div>
  );
};
