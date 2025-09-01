import React, { useState } from "react";

const Modal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <div>
      <button
        type="button"
        className="btn btn-primary"
        onClick={openModal}
      >
        Open modal
      </button>
      
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Dialog Title</h3>
              <button
                type="button"
                className="text-gray-400 hover:text-gray-600 text-2xl"
                onClick={closeModal}
              >
                ×
              </button>
            </div>
            
            <div className="mb-4 text-gray-700">
              This is a working modal! It opens and closes properly using React state instead of relying on FlyonUI JavaScript.
            </div>
            
            <div className="flex justify-end gap-2">
              <button
                type="button"
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
                onClick={closeModal}
              >
                Close
              </button>
              <button 
                type="button" 
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Modal;