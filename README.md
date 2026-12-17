# EpicraJ Journal

A responsive blogging platform built with React and Appwrite. Create, edit, and publish posts with a rich-text editor, image uploads, and user authentication.

## Features

- Sign up, log in, and log out with Appwrite authentication
- Create, edit, and delete blog posts
- Write formatted content with TinyMCE
- Upload featured images to Appwrite Storage
- Browse published posts in a responsive dark-themed interface

## Tech stack

- React 18 and Vite
- Appwrite Web SDK for authentication, database, and storage
- TinyMCE React editor
- Redux Toolkit and React Router
- Tailwind CSS

## Getting started

### Requirements

- Node.js and npm
- An Appwrite project
- A Tiny Cloud API key for the editor

### Install

```bash
npm install
```

Copy the example environment file and add your project values:

```powershell
Copy-Item .env.example .env
```

Set the following values in `.env`:

```env
VITE_APPWRITE_URL=https://<REGION>.cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_posts_collection_id
VITE_APPWRITE_BUCKET_ID=your_images_bucket_id
VITE_TINYMCE_API_KEY=your_tinymce_cloud_api_key
```

Replace `<REGION>` with the region of your Appwrite project. In Appwrite, add `localhost` as a Web platform (and add your production domain when deploying). Create a Tiny Cloud API key and restrict its allowed domains to the domains where the app runs.

### Appwrite setup

Create a database, a posts collection, and a storage bucket. Configure these post attributes:

| Attribute | Type | Purpose |
| --- | --- | --- |
| `title` | String | Post title |
| `content` | String | Rich-text post content |
| `featuredImage` | URL | Appwrite file-view URL |
| `status` | String | `active` or `inactive` |
| `userId` | String | Author's Appwrite user ID |

The post slug is used as the Appwrite document ID; it is not a separate attribute.

Allow public read access if visitors should browse posts. This app does not assign per-document database permissions, so do not store private drafts in a collection that grants public read access. Configure create, update, and delete permissions for authenticated users according to your access policy; use Appwrite document-level security if edits must be limited to each post's author.

For image uploads, enable **File-level security** on the bucket and allow authenticated users to create files. New featured images receive public read permission so visitors can view them. Configure bucket permissions for file deletion according to your access policy.

### Run locally

```bash
npm run dev
```

Vite reads `.env` when it starts. Restart the dev server after changing environment variables.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Security notes

- Do not commit `.env` or put Appwrite server API keys in `VITE_` variables. Vite exposes `VITE_` values to browser code.
- TinyMCE Cloud API keys are used by the browser; restrict the key to your app's domains in Tiny Cloud.
- Review Appwrite collection and bucket permissions before deployment. Public read permissions make the related posts or images viewable by anyone.
