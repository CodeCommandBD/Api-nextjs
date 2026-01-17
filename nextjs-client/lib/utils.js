export const getImageUrl = (path, username = "User") => {
  if (!path)
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=random&size=200`;
  if (path.startsWith("http")) return path;
  return `http://localhost:5000/${path}`;
};
