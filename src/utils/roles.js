export const getUserRole = () => {
  const user = localStorage.getItem("user");
  if (!user) return null;

  try {
    return JSON.parse(user).role; // ✅ safest
  } catch {
    return null;
  }
};

export const hasRole = (allowedRoles) => {
  const role = getUserRole();
  return role && allowedRoles.includes(role);
};