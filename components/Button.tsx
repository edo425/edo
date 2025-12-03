import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  gridClass?: string;
  type?: 'number' | 'operator' | 'function' | 'equals' | 'clear' | 'memory';
}

const Button: React.FC<ButtonProps> = ({ label, onClick, gridClass = 'col-span-1', type = 'number' }) => {
  const baseClasses = 'h-16 rounded-xl flex items-center justify-center text-xl font-semibold transition-all duration-100 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-light-bg dark:focus:ring-offset-dark-bg';
  
  const typeClasses = {
    number: `
      bg-light-bg dark:bg-dark-bg text-light-primary dark:text-dark-primary 
      shadow-[5px_5px_10px_#a3b1c6,-5px_-5px_10px_#ffffff] 
      dark:shadow-[5px_5px_10px_#21242b,-5px_-5px_10px_#373c49]
      active:shadow-inner active:shadow-black/10 dark:active:shadow-black/20
      focus:ring-accent
    `,
    operator: `
      bg-accent text-white
      shadow-[5px_5px_10px_#3b63c3,-5px_-5px_10px_#5995ff]
      dark:shadow-[5px_5px_10px_#3b63c3,-5px_-5px_10px_#5995ff]
      active:shadow-inner active:shadow-black/20
      focus:ring-white
    `,
    function: `
      bg-light-bg dark:bg-dark-bg text-light-secondary dark:text-dark-secondary
      shadow-[5px_5px_10px_#a3b1c6,-5px_-5px_10px_#ffffff] 
      dark:shadow-[5px_5px_10px_#21242b,-5px_-5px_10px_#373c49]
      active:shadow-inner active:shadow-black/10 dark:active:shadow-black/20
      focus:ring-accent
    `,
    equals: `
      bg-accent text-white font-bold
      shadow-[5px_5px_10px_#3b63c3,-5px_-5px_10px_#5995ff]
      dark:shadow-[5px_5px_10px_#3b63c3,-5px_-5px_10px_#5995ff]
      active:shadow-inner active:shadow-black/20
      focus:ring-white
    `,
    clear: `
       bg-light-bg dark:bg-dark-bg text-red-500
      shadow-[5px_5px_10px_#a3b1c6,-5px_-5px_10px_#ffffff] 
      dark:shadow-[5px_5px_10px_#21242b,-5px_-5px_10px_#373c49]
      active:shadow-inner active:shadow-black/10 dark:active:shadow-black/20
      focus:ring-red-500
    `,
    memory: `
      bg-light-bg dark:bg-dark-bg text-purple-500
      shadow-[5px_5px_10px_#a3b1c6,-5px_-5px_10px_#ffffff] 
      dark:shadow-[5px_5px_10px_#21242b,-5px_-5px_10px_#373c49]
      active:shadow-inner active:shadow-black/10 dark:active:shadow-black/20
      focus:ring-purple-500
    `,
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${typeClasses[type]} ${gridClass}`}
    >
      {label}
    </button>
  );
};

export default Button;