import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import ApplicationsProvider from './components/ApplicationsProvider';
import './index.css';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<BrowserRouter>
			{/* Outside App so every route reads the same applications. */}
			<ApplicationsProvider>
				<App />
			</ApplicationsProvider>
		</BrowserRouter>
	</StrictMode>
);