function today() {
	const now = new Date();
	const month = String(now.getMonth() + 1).padStart(2, '0');
	const day = String(now.getDate()).padStart(2, '0');
	return `${now.getFullYear()}-${month}-${day}`;
}

function isWebUrl(text) {
	try {
		return ['http:', 'https:'].includes(new URL(text).protocol);
	} catch {
		return false;
	}
}

export default function validate(values) {
	const errors = {};

	if (!values.company.trim()) errors.company = 'Company is required.';
	if (!values.role.trim()) errors.role = 'Role is required.';

	if (!values.appliedOn) errors.appliedOn = 'Applied date is required.';
	else if (values.appliedOn > today()) errors.appliedOn = 'Applied date cannot be in the future.';

	const url = values.url.trim();
	if (url && !isWebUrl(url)) errors.url = 'Enter a full URL starting with http:// or https://';

	return errors;
}