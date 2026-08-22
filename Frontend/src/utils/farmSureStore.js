export const getData = (key, fallback = []) => {
  try {
    const data = localStorage.getItem(key);

    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

export const setData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));

  // Important:
  // "storage" event does not fire in the same tab.
  // This custom event makes our own FarmSure pages react immediately.
  window.dispatchEvent(
    new CustomEvent("farmsure-data-change", {
      detail: { key },
    })
  );
};

export const subscribeToData = (callback) => {
  const handleChange = () => {
    callback();
  };

  window.addEventListener(
    "farmsure-data-change",
    handleChange
  );

  window.addEventListener(
    "storage",
    handleChange
  );

  return () => {
    window.removeEventListener(
      "farmsure-data-change",
      handleChange
    );

    window.removeEventListener(
      "storage",
      handleChange
    );
  };
};