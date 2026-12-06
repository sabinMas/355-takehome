import { useNavigate } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';
import useApplications from '../hooks/useApplications';

export default function NewApplicationPage() {
	const { loading, error, dispatch } = useApplications();
	const navigate = useNavigate();

	if (loading) return <p className="loading">Loading…</p>;
	if (error) return <p className="error">{error}</p>;

	function handleAdd(values) {
		
		const application = { ...values, id: `app-${crypto.randomUUID()}` };
		dispatch({ type: 'added', application });
		navigate(`/applications/${application.id}`);
	}

	return (
		<>
			<div className="page-head">
				<h2>New application</h2>
			</div>
			<ApplicationForm submitLabel="Add application" cancelTo="/" onSubmit={handleAdd} />
		</>
	);
}