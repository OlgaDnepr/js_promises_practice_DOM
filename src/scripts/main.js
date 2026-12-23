'use strict';

function showNotification(message, className) {
  const notification = document.createElement('div');

  notification.dataset.qa = 'notification';
  notification.classList.add(className);
  notification.textContent = message;

  document.body.append(notification);
}

const firstPromise = new Promise((resolve, reject) => {
  const handleLeftClick = (e) => {
    if (e.button === 0) {
      clearTimeout(timerId);
      document.removeEventListener('mousedown', handleLeftClick);
      resolve('First promise was resolved on a left click in the document');
    }
  };

  const timerId = setTimeout(() => {
    document.removeEventListener('mousedown', handleLeftClick);
    reject(
      new Error('First promise was rejected in 3 seconds if not clicked'),
    );
  }, 3000);

  document.addEventListener('mousedown', handleLeftClick);
});

const secondPromise = new Promise((resolve) => {
  const cleanup = () => {
    document.removeEventListener('mousedown', handleMouseDown);
    document.removeEventListener('contextmenu', handleContextMenu);
  };

  const handleMouseDown = (e) => {
    if (e.button === 0 || e.button === 2) {
      cleanup();
      resolve('Second promise was resolved');
    }
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    cleanup();
    resolve('Second promise was resolved');
  };

  document.addEventListener('mousedown', handleMouseDown);
  document.addEventListener('contextmenu', handleContextMenu);
});

const thirdPromise = new Promise((resolve) => {
  let hasLeftClick = false;
  let hasRightClick = false;

  const checkDone = () => {
    if (hasLeftClick && hasRightClick) {
      document.removeEventListener('click', handleLeftClick);
      document.removeEventListener('contextmenu', handleRightClick);
      resolve(
        'Third promise was resolved only after both left and right clicks'
          + ' happened',
      );
    }
  };

  const handleLeftClick = () => {
    hasLeftClick = true;
    checkDone();
  };

  const handleRightClick = (e) => {
    e.preventDefault();
    hasRightClick = true;
    checkDone();
  };

  document.addEventListener('click', handleLeftClick);
  document.addEventListener('contextmenu', handleRightClick);
});

firstPromise.then(
  (message) => showNotification(message, 'success'),
  (error) => showNotification(error.message || error, 'error'),
);

secondPromise.then(
  (message) => showNotification(message, 'success'),
  (error) => showNotification(error.message || error, 'error'),
);

thirdPromise.then(
  (message) => showNotification(message, 'success'),
  (error) => showNotification(error.message || error, 'error'),
);
