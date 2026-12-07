# Qatar AI Sourcing

Qatar AI Sourcing is a Qatar-focused sourcing marketplace prototype for individual and business buyers and suppliers. The approved prototype will demonstrate how buyers can structure sourcing requests, discover fictional supplier listings, prepare RFQs, and compare simulated quotations.

**Current state:** This repository contains the local Next.js starter, not the marketplace workflows. See [PROJECT_STATUS.md](./PROJECT_STATUS.md) for what is implemented and [PROJECT_REQUIREMENTS.md](./PROJECT_REQUIREMENTS.md) for the approved scope.

## Technologies

- Next.js 16 with the App Router
- React 19
- TypeScript
- ESLint
- npm
- CSS Modules and global CSS

The application is intended to run locally. It currently has no database, authentication, AI provider, external search, payment, or supplier-document service integration.

## Open and run locally

1. Install Node.js 20.9 or later, which is required by the installed Next.js version.
2. Open Visual Studio Code, choose **File → Open Folder**, and select:

   ```text
   C:\Users\Surface Book 2\Desktop\Qatar AI Sourcing
   ```

3. Open a terminal in that folder. If dependencies are not installed (for example, in a fresh copy of the project), run:

   ```powershell
   npm install
   ```

4. Start the development server:

   ```powershell
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in a browser. If the terminal reports a different port, use the URL it prints.

The development server serves the application from this computer. The current starter page is the default Next.js scaffold; approved marketplace features have not been implemented.

## Stop the application

Focus the terminal running the development server and press **Ctrl+C**. Confirm if the terminal asks whether to terminate the process.

## Useful project commands

Run these from the project folder:

```powershell
npm run lint
npm run build
```

## Troubleshooting

- **`npm` or `node` is not recognized:** Install Node.js 20.9 or later, close and reopen the terminal, then check `node --version` and `npm --version`.
- **Dependencies are missing:** Run `npm install` from the project folder and wait for it to finish before starting the server.
- **Port 3000 is already in use:** Use the alternate local URL shown in the terminal, or start on another port with `npm run dev -- --port 3001`.
- **The page does not reflect a change:** Confirm the development server is still running. If needed, stop it with Ctrl+C and run `npm run dev` again.
- **A build or lint command reports an error:** Read the first error and its file path in the terminal output, correct that issue, and rerun the command. Do not ignore TypeScript or lint errors.

Next.js may display a notice about its optional anonymous telemetry when running framework commands. The application has no analytics integration; telemetry preferences can be managed with the Next.js CLI.
