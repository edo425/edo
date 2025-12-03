import React from 'react';

interface HistoryPanelProps {
  history: string[];
  isOpen: boolean;
  onClose: () => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, isOpen, onClose }) => {
  return (
    <>
      {/* Mobile History Panel with Overlay */}
      <div className={`md:hidden fixed inset-0 z-20 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
        <div className={`absolute top-0 right-0 h-full w-4/5 max-w-sm bg-light-bg dark:bg-dark-bg p-4 flex flex-col shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <HistoryContent history={history} />
        </div>
      </div>

      {/* Desktop History Panel */}
      <div className="hidden md:flex w-80 bg-light-bg dark:bg-dark-bg p-4 flex-col">
         <HistoryContent history={history} />
      </div>
    </>
  );
};

const HistoryContent: React.FC<{history: string[]}> = ({ history }) => (
    <>
        <h2 className="text-2xl font-bold text-light-primary dark:text-dark-primary mb-4 border-b pb-2 border-light-secondary/20 dark:border-dark-secondary/20">History</h2>
        <div className="flex-grow overflow-y-auto pr-2 -mr-2 space-y-3 custom-scrollbar">
            {history.length === 0 ? (
            <p className="text-light-secondary dark:text-dark-secondary text-center mt-8">No calculations yet.</p>
            ) : (
            <ul className="space-y-3">
                {history.slice().reverse().map((calculation, index) => (
                <li key={index} className="text-light-primary dark:text-dark-primary text-right break-all p-3 rounded-lg bg-light-bg dark:bg-dark-bg shadow-inner shadow-black/10 dark:shadow-black/20">
                    {calculation}
                </li>
                ))}
            </ul>
            )}
        </div>
    </>
);


export default HistoryPanel;