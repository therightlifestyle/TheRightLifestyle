/** Shared route list — every English route of the site. */
export const ROUTES = [
  '/TheRightLifestyle/',
  '/TheRightLifestyle/services/',
  '/TheRightLifestyle/services/business/',
  '/TheRightLifestyle/services/creative/',
  '/TheRightLifestyle/services/technology/',
  '/TheRightLifestyle/services/content/',
  '/TheRightLifestyle/work/',
  '/TheRightLifestyle/process/',
  '/TheRightLifestyle/pricing/',
  '/TheRightLifestyle/about/',
  '/TheRightLifestyle/who-we-help/',
  '/TheRightLifestyle/faq/',
  '/TheRightLifestyle/contact/',
  '/TheRightLifestyle/privacy/',
  '/TheRightLifestyle/terms/',
] as const;

export const ALL_PATHS = [...ROUTES, '/TheRightLifestyle/founder/', '/TheRightLifestyle/services/ventures/', '/TheRightLifestyle/404.html'];
