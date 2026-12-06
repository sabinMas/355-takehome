A React app for tracking the jobs I've applied for. I can add, edit and delete applications, filter and search them, and everything is still there after a reload.

## Run it

```bash
npm install
npm run dev
```

## Pages

- `/` shows the list with a summary, status filter and search
- `/applications/new` adds an application
- `/applications/:id` shows the details, with edit and delete
- `/applications/:id/edit` edits an application

## Validation

- Company, role and applied date are required
- Applied date can't be in the future
- Posting URL is optional, but if given it must start with `http://` or `https://`

## Dev decisions

- Errors are worked out from the form values on every render instead of being stored, and a message only shows after a field was visited or submit was tried.
- Applications are saved to `localStorage`. If nothing usable is saved, including corrupt data, the starting data is fetched instead.
- Delete asks for confirmation, then goes back to the list.

