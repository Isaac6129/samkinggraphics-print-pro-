'use client';

export function Toaster() {
  return (
    <div
      id="toast-container"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2"
    />
  );
}

export function toast(message: string, type: 'success' | 'error' | 'info' = 'info') {
  // Check if we're in the browser
  if (typeof window === 'undefined') {
    console.log(`[Toast - SSR] ${type}: ${message}`);
    return;
  }

  try {
    const container = document.getElementById('toast-container');
    if (!container) {
      console.warn('Toast container not found');
      return;
    }

    const toastElement = document.createElement('div');
    toastElement.className = `px-4 py-3 rounded-lg shadow-lg text-white transition-opacity duration-300 ${
      type === 'success' ? 'bg-green-500' :
      type === 'error' ? 'bg-red-500' :
      'bg-blue-500'
    }`;
    toastElement.textContent = message;

    container.appendChild(toastElement);

    setTimeout(() => {
      toastElement.style.opacity = '0';
      setTimeout(() => {
        if (container.contains(toastElement)) {
          container.removeChild(toastElement);
        }
      }, 300);
    }, 3000);
  } catch (error) {
    console.error('Error showing toast:', error);
  }
}

