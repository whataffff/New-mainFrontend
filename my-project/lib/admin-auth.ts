export const ADMIN_AUTH_COOKIE = "stairs_admin_auth";

const ADMIN_LOGIN =
  process.env.ADMIN_LOGIN ?? "Евгений Кузнецов";
const ADMIN_PASSWORD =
  process.env.ADMIN_PASSWORD ?? "Mm16292117";

const ADMIN_COOKIE_VALUE =
  process.env.ADMIN_COOKIE_VALUE ?? "stairs-admin-authorized";

export const isValidAdminCredentials = (
  login: string,
  password: string
): boolean => {
  return login === ADMIN_LOGIN && password === ADMIN_PASSWORD;
};

export const getAdminCookieValue = (): string => ADMIN_COOKIE_VALUE;
