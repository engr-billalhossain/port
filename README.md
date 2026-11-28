# Billal Hossain - Developer Portfolio

A recruiter-focused personal portfolio built with Next.js App Router, React,
strict TypeScript, Tailwind CSS v4, shadcn/ui, and Lucide icons.

## Run locally

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Edit portfolio content

Update the typed content in `src/data/portfolio.ts`. It contains the profile,
links, about copy, skills, featured projects, and education timeline. Project
summaries, features, architecture descriptions, and repository URLs are clearly
marked as editable demo copy; replace these with details verified against the
actual projects before publishing.

## Contact form setup

The form validates on the client and server and sends email using the Resend
HTTP API. It returns an explicit configuration error until valid credentials
are set.

1. Copy `.env.example` to `.env.local`.
2. Set `RESEND_API_KEY` to a Resend API key.
3. Set `CONTACT_EMAIL` to the inbox that should receive messages.
4. Set `CONTACT_FROM_EMAIL` to a sender address verified with Resend. The
   example uses Resend's onboarding sender for testing; use a verified domain
   for production.
5. Restart the development server after changing environment variables.

Never expose the Resend API key in client-side code or commit it to source
control. The checked-in `.env.example` contains placeholders only.

## Build and verification checklist

Run the same checks locally before deployment:

```powershell
npm run lint
npm run build
```

- [ ] Fix every ESLint or TypeScript error reported by those commands.
- [ ] Confirm the root page builds without hydration warnings.
- [ ] Check the mobile navigation, theme switch, project detail dialogs, and
  reduced-motion behavior.
- [ ] Submit a valid and invalid contact form; verify success and error toast
  feedback.
- [ ] Configure the three Resend environment variables before expecting email
  delivery. Without them, the endpoint responds with `503` and the form shows
  the configuration message.
- [ ] Check every social, resume, live-demo, and repository link before launch.
- [ ] Replace the project's clearly marked demo copy and placeholder repository
  URLs with accurate details.

## Deploy to Vercel

1. Push the project to a Git provider and import the repository in Vercel, or
   use the CLI:

   ```powershell
   npx vercel
   ```

2. Add `RESEND_API_KEY`, `CONTACT_EMAIL`, and `CONTACT_FROM_EMAIL` in the
   Vercel project's **Settings > Environment Variables**. Add them to every
   environment where the contact form should send email.
3. Redeploy after setting or changing environment variables.
4. Run a production deployment:

   ```powershell
   npx vercel --prod
   ```

Vercel detects the Next.js framework and uses the project's build configuration.
