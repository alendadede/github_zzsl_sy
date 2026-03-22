export const getImage = (url) => {
  return new URL(`../assets/image/${url}`, import.meta.url).href;
};
