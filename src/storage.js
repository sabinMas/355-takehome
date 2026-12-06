const STORAGE_KEY = 'job-tracker-applications';

/**
 * JSON.parse only proves the text was valid JSON, not that it is OUR data.
 * Without this check a stray value such as {} would get past the parse and
 * crash the list on the first .toLowerCase() call.
 */
function isApplication(item) {
	return ['id', 'company', 'role', 'status', 'appliedOn', 'source', 'url', 'notes'].every(
		(key) => typeof item?.[key] === 'string'
	);
}

/**
 * The saved applications, or null when there is nothing usable.
 *
 * null means "fetch the starting data". An empty array is different: it means
 * the user deleted everything and should stay that way.
 */
export function loadApplications() {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
		return Array.isArray(saved) && saved.every(isApplication) ? saved : null;
	} catch {
	
		return null;
	}
}

export function saveApplications(applications) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
	} catch {
		
	}
}