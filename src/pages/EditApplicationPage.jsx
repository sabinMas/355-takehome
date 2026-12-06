import { Link, useNavigate, useParams } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';
import useApplications from '../hooks/useApplications';

export default function EditApplicationPage() {
	const { id } = useParams();
	const { applications, loading, error, dispatch } = useApplications();
	const navigate = useNavigate();

	if (loading) return <p className="loading">Loading…</p>;
	if (error) return <p className="error">{error}</p>;

	const application = applications.find((item) => item.id === id);

	if (!application) {
		return (
			<div className="empty">
				<p>No application with that id.</p>
				<Link className="btn" to="/">
					Back to applications
				</Link>
			</div>
		);
	}

	function handleSave(values) {
		dispatch({ type: 'updated', application: { ...values, id } });
		navigate(`/applications/${id}`);
	}

	return (
		<>
			<div className="page-head">
				<h2>Edit application</h2>
			</div>
			<ApplicationForm
				key={id}
				initialValues={application}
				submitLabel="Save changes"
				cancelTo={`/applications/${id}`}
				onSubmit={handleSave}
			/>
		</>
	);
}
