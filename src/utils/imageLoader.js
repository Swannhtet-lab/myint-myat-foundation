// Dynamically import all assets so Vite bundles and hashes them correctly in both dev and production
const assetModules = import.meta.glob('../assets/**/*.{jpg,jpeg,png,JPG,PNG,webp,svg}', {
  eager: true,
  import: 'default',
});

/**
 * Resolves a stored image path from data.json (e.g. "src/assets/foo.jpg")
 * to the proper Vite URL (dev or hashed production build).
 */
export function getAssetUrl(imagePath) {
  if (!imagePath) return '';

  if (imagePath.startsWith('http://') || imagePath.startsWith('https://') || imagePath.startsWith('data:')) {
    return imagePath;
  }

  // Normalize path with forward slashes
  let cleanPath = imagePath.replace(/\\/g, '/');
  if (cleanPath.startsWith('/')) {
    cleanPath = cleanPath.slice(1);
  }

  // Exact match or relative match
  const relativeKey = cleanPath.replace(/^src\//, '../');
  if (assetModules[relativeKey]) {
    return assetModules[relativeKey];
  }
  if (assetModules['/' + cleanPath]) {
    return assetModules['/' + cleanPath];
  }

  // Fallback: match by filename
  const filename = cleanPath.split('/').pop();
  if (filename) {
    for (const [key, val] of Object.entries(assetModules)) {
      if (key.endsWith('/' + filename)) {
        return val;
      }
    }
  }

  return cleanPath;
}

export default getAssetUrl;
