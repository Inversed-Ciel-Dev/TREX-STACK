
import React from 'react';

const LoadingSpinner = () => (
    <svg className="animate-spin h-8 w-8 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const loadingMessages = [
    "Analyzing your delicious photo...",
    "Consulting with our virtual chefs...",
    "Uncovering the secret ingredients...",
    "Unbottling our formula...",
    "Simmering the recipe details...",
    "Plating the instructions now...",
    "Checking for Edibility..."
];

export const LoadingState: React.FC<{imageUrl: string}> = ({imageUrl}) => {
    const [message, setMessage] = React.useState(loadingMessages[0]);

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setMessage(prevMessage => {
                const currentIndex = loadingMessages.indexOf(prevMessage);
                const nextIndex = (currentIndex + 1) % loadingMessages.length;
                return loadingMessages[nextIndex];
            });
        }, 2500);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-lg">
            <div className="flex flex-col items-center text-center">
                 <div className="w-full max-w-md h-80 mb-6 rounded-lg overflow-hidden shadow-inner border border-gray-200 dark:border-gray-700">
                    <img src={imageUrl} alt="Uploaded food" className="w-full h-full object-cover opacity-50" />
                </div>
                <LoadingSpinner />
                <p className="mt-4 text-lg font-medium text-gray-700 dark:text-gray-300">{message}</p>
            </div>
        </div>
    );
};
