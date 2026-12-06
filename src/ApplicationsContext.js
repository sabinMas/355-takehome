import { createContext } from 'react';

/**
 * The shared store. The provider fills it in and useApplications reads it.
 *
 * It lives in its own file so the provider file only exports a component,
 * which is what Vite's fast refresh expects.
 */
export const ApplicationsContext = createContext(null);