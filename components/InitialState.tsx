
import React, { useRef } from 'react';

interface InitialStateProps {
  onImageUpload: (file: File) => void;
}

const UploadIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

export const InitialState: React.FC<InitialStateProps> = ({ onImageUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  return (
    <div className="bg-white dark:bg-rose-500 p-8 rounded-3xl shadow-lg text-center">
      <div className="border-4 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-8 sm:p-12">
        <div className="mx-auto h-20 w-20 flex items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/50">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
           </svg>
        </div>
        <h2 className="mt-6 text-2xl font-bold text-white dark:text-gray-800">Get a Recipe in a Snap</h2>
        <p className="mt-2 text-base text-gray-500 dark:text-gray-200">
          Have a picture of a delicious meal? Upload it here and our AI chef will whip up a recipe for you.
        </p>
        <div className="mt-8">
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={handleButtonClick}
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-rose-500 bg-gray-700 hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-200 ease-in-out transform hover:scale-105 hover:border-black hover:text-gray-800"
          >
            <UploadIcon className="w-5 h-5 mr-2"/>
            Upload a Photo
          </button>
        </div>
      </div>
    </div>
  );
};
