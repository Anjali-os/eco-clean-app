# EcoClean

EcoClean is a responsive mock-first waste management dashboard for citizens, collectors, and administrators. It uses local mock data and local state only, so it can be deployed on Vercel without any API keys or backend services.

## Features
- Citizen reporting dashboard with mock complaint submission
- Collector task board with mock assignment updates
- Admin overview with mock fleet and report management
- Responsive layout for desktop and mobile
- Fully local mock data and no external API dependency

## Local development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```

## Deployment on Vercel
1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Use the default build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.

## Security notes
- No API keys are required for this project.
- Do not commit any real Firebase or Gemini credentials.
- If you want to enable live integrations later, store secrets in Vercel environment variables instead of the source code.
