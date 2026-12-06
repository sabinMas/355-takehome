import { useEffect, useReducer } from 'react';
import { ApplicationsContext } from '../ApplicationsContext';
import ApplicationsReducer from '../ApplicationsReducer';

/**
 * Holds the applications once, near the root, for every page to share.
 *
 * This took over the fetching that useApplications did in take-home #3. With
 * a copy per page, an edit on one page would never reach the other.
 */

// Absolute, so it resolves the same from every route.
const APPLICATIONS_URL = '/applications.json';

const initialState = { applications: [], loading: true, error: null };

export default function ApplicationsProvider({ children }) {
	const [state, dispatch] = useReducer(ApplicationsReducer, initialState);

	useEffect(() => {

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
	}, []);

	return (
		<ApplicationsContext.Provider value={{ ...state, dispatch }}>
			{children}
		</ApplicationsContext.Provider>
	);
}