import { useContext } from 'react';
import { ApplicationsContext } from '../ApplicationsContext';

/**
 * Fetch the applications once and report the three things a caller needs:
 * what came back, whether it is still loading, and whether it failed.
 *
 * This was the top of App in stage 2. It moved into a hook because two routes
 * now need it — the list and the detail page — and copying the effect into
 * both would mean two places to fix when the URL or the error handling
 * changes.
 */
export default function useApplications() {
	const store = useContext(ApplicationsContext);
	if (!store) throw new Error('useApplications must be used inside ApplicationsProvider');
	return store;
}