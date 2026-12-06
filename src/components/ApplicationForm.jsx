import { useState } from 'react';
import { Link } from 'react-router-dom';
import { STATUSES, STATUS_LABELS } from '../statuses';

const BLANK = {
	company: '',
	role: '',
	status: 'applied',
	appliedOn: '',
	source: '',
	url: '',
	notes: ''
};

/**
 * The form for adding AND editing. The only difference between the two is
 * initialValues: blank for a new application, the existing one for an edit.
 *
 * Every input is controlled: its value comes from `values` and every
 * keystroke goes through handleChange.
 */
export default function ApplicationForm({ initialValues = BLANK, submitLabel, cancelTo, onSubmit }) {
	const [values, setValues] = useState(initialValues);

	// One handler for every input. The name attribute says which value changed.
	function handleChange(event) {
		const { name, value } = event.target;
		setValues((previous) => ({ ...previous, [name]: value }));
	}

	function handleSubmit(event) {
		event.preventDefault();
		onSubmit(values);
	}
	function fieldProps(name) {
		return { id: name, name, value: values[name], onChange: handleChange };
	}

	return (
		<form className="panel" onSubmit={handleSubmit}>
			<div className="form-row">
				<div className="field">
					<label htmlFor="company">Company</label>
					<input {...fieldProps('company')} />
				</div>
				<div className="field">
					<label htmlFor="role">Role</label>
					<input {...fieldProps('role')} />
				</div>
			</div>

			<div className="form-row">
				<div className="field">
					<label htmlFor="status">Status</label>
					<select {...fieldProps('status')}>
						{STATUSES.map((status) => (
							<option key={status} value={status}>
								{STATUS_LABELS[status]}
							</option>
						))}
					</select>
				</div>
				<div className="field">
					<label htmlFor="appliedOn">Applied date</label>
					<input type="date" {...fieldProps('appliedOn')} />
				</div>
			</div>

			<div className="field">
				<label htmlFor="source">Source</label>
				<input {...fieldProps('source')} />
			</div>
			<div className="field">
				<label htmlFor="url">Posting URL</label>
				<input type="url" {...fieldProps('url')} />
			</div>
			<div className="field">
				<label htmlFor="notes">Notes</label>
				<textarea rows="4" {...fieldProps('notes')} />
			</div>

			<div className="actions">
				<button type="submit" className="btn btn-primary">
					{submitLabel}
				</button>
				<Link to={cancelTo} className="btn">
					Cancel
				</Link>
			</div>
		</form>
	);
}