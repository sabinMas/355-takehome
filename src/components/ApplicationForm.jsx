import { useState } from 'react';
import { Link } from 'react-router-dom';
import { STATUSES, STATUS_LABELS } from '../statuses';
import validate from '../validate';

const BLANK = {
	company: '',
	role: '',
	status: 'applied',
	appliedOn: '',
	source: '',
	url: '',
	notes: ''
};

function Field({ name, label, error, children }) {
	return (
		<div className={error ? 'field invalid' : 'field'}>
			<label htmlFor={name}>{label}</label>
			{children}
			{error && (
				<div className="message" id={`${name}-error`}>
					{error}
				</div>
			)}
		</div>
	);
}

export default function ApplicationForm({ initialValues = BLANK, submitLabel, cancelTo, onSubmit }) {
	const [values, setValues] = useState(initialValues);
	const [touched, setTouched] = useState({});
	const [submitted, setSubmitted] = useState(false);

	const errors = validate(values);
	const errorFor = (name) => (touched[name] || submitted ? errors[name] : undefined);

	function handleChange(event) {
		const { name, value } = event.target;
		setValues((previous) => ({ ...previous, [name]: value }));
	}

	function handleBlur(event) {
		const { name } = event.target;
		setTouched((previous) => ({ ...previous, [name]: true }));
	}

	function handleSubmit(event) {
		event.preventDefault();
		setSubmitted(true);
		if (Object.keys(errors).length > 0) return;

		onSubmit({
			...values,
			company: values.company.trim(),
			role: values.role.trim(),
			source: values.source.trim(),
			url: values.url.trim(),
			notes: values.notes.trim()
		});
	}

	function fieldProps(name) {
		const error = errorFor(name);
		return {
			id: name,
			name,
			value: values[name],
			onChange: handleChange,
			onBlur: handleBlur,
			'aria-invalid': Boolean(error),
			'aria-describedby': error ? `${name}-error` : undefined
		};
	}

	return (
		<form className="panel" onSubmit={handleSubmit} noValidate>
			<div className="form-row">
				<Field name="company" label="Company" error={errorFor('company')}>
					<input {...fieldProps('company')} />
				</Field>
				<Field name="role" label="Role" error={errorFor('role')}>
					<input {...fieldProps('role')} />
				</Field>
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
				<Field name="appliedOn" label="Applied date" error={errorFor('appliedOn')}>
					<input type="date" {...fieldProps('appliedOn')} />
				</Field>
			</div>

			<div className="field">
				<label htmlFor="source">Source</label>
				<input {...fieldProps('source')} />
			</div>
			<Field name="url" label="Posting URL" error={errorFor('url')}>
				<input type="url" {...fieldProps('url')} />
			</Field>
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