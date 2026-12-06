import { useEffect, useReducer } from 'react';
import { ApplicationsContext } from '../ApplicationsContext';
import ApplicationsReducer from '../ApplicationsReducer';
import { loadApplications, saveApplications } from '../storage';

/**
 * Holds the applications once, near the root, for every page to share.
 *
 * This took over the fetching that useApplications did in take-home #3. With
 * a copy per page, an edit on one page would never reach the other.
 */

// Absolute, so it resolves the same from every route.
const APPLICATIONS_URL = '/applications.json';
function createInitialState() {
	const saved = loadApplications();
	return { applications: saved ?? [], loading: saved === null, error: null };
}

export default function ApplicationsProvider({ children }) {
	const [state, dispatch] = useReducer(ApplicationsReducer, null, createInitialState);
	const { applications, loading, error } = state;

	// Only fetches on a first visit, or when what was saved could not be used.
	useEffect(() => {
		if (!loading) return;

		const controller = new AbortController();

		fetch(APPLICATIONS_URL, { signal: controller.signal })
			.then((response) => {
			
				if (!response.ok) throw new Error(`Could not load applications (${response.status})`);
				return response.json();
			})
			.then((data) => dispatch({ type: 'loaded', applications: data }))
			.catch((problem) => {
				if (problem.name === 'AbortError') return;
				dispatch({ type: 'loadFailed', message: problem.message });
			});

		return () => controller.abort();
	}, [loading]);

	useEffect(() => {
		if (!loading && !error) saveApplications(applications);
	}, [applications, loading, error]);

	return (
		<ApplicationsContext.Provider value={{ ...state, dispatch }}>
			{children}
		</ApplicationsContext.Provider>
	);
}