export const getLocalPreviewSrc = (src) => {
  if (!src) return src;

  const filename = src.split('/').pop();
  if (!filename) return src;

  return `/videos/previews/${filename}`;
};
