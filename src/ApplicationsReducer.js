/**
 * Every change to the applications goes through this function as a named
 * action: loaded, loadFailed, added, updated or deleted.
 *
 * It returns a NEW state each time and never edits the old one, because React
 * only re-renders when it sees a different object.
 */
export default function applicationsReducer(state, action) {
	switch (action.type) {
		case 'loaded':
			return { applications: action.applications, loading: false, error: null };
		case 'loadFailed':
			return { ...state, loading: false, error: action.message };
		case 'added':
			return { ...state, applications: [...state.applications, action.application] };
		case 'updated':
			return {
				...state,
				applications: state.applications.map((application) =>
					application.id === action.application.id ? action.application : application
				)
			};
		case 'deleted':
			return {
				...state,
				applications: state.applications.filter((application) => application.id !== action.id)
			};
		default:
			throw new Error(`Unknown action type: ${action.type}`);
	}
}