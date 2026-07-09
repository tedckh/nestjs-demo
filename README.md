# NestJS Configuration Management Architecture

This codebase contains architectural blueprints for configuration management across multiple environments (Local, Dev, UAT, and Production). Adhering to the **Twelve-Factor App** methodology, this design enforces a strict separation of config from code, ensuring zero-secret hardcoding and full environment parity.

Two distinct implementation strategies have been created on separate branches for team review and A/B testing.

## 🌐 Core Architectural Principles

1. **Environment Parity**: The NestJS codebase relies on a singular configuration schema/skeleton across all deployment targets (Local, Docker, and Cloud).
2. **Device Isolation (Anti-Pollution)**: Local development forces the usage of an uncommitted `.env.local` file. This isolates the application from messy, cluttered, or conflicting system environment variables on developers' local machines.
3. **Build Once, Run Anywhere**: The compiled Docker Image is completely sterile (contains no secrets/passwords). The exact same artifact can be deployed to Dev or UAT, fetching its configuration directly from the host environment's operating system memory via runtime injection.

---

## 📂 Approach A: YAML + Environment Variables Hybrid

> **Branch Name:** `feat/config-yaml-env-hybrid`

This approach leverages structural YAML files as the configuration skeleton and implements a custom regex loader to support `${VAR:-default}` fallback syntax, balancing readability with deployment flexibility.

---

## 📂 Approach B: Pure TypeScript Strongly-Typed Object Scheme (Current Branch)

> **Branch Name:** `feat/config-pure-ts`

This strategy replaces external configuration layouts entirely with native TypeScript interfaces and configuration objects, mapping environmental mappings natively to maximize compile-time validation.

### 🚀 Local Development Quickstart

1. Clone the template to create your local isolated environment file:
   ```bash
   cp .env.example .env.local
   ```
2. Modify the connection values in `.env.local` to match your local setup (this file is pre-configured in `.gitignore`).
3. Fire up the development server:
   ```bash
   npm run start:dev
   ```
   _Note: The application aggregates configurations via an unpolluted runtime mapper inside `env.config.ts`. If the `.env.local` file is missing, standard fallbacks within the code prevent crashes and launch the application seamlessly._

### 🐳 Local Docker Containerization Testing

To simulate production-like memory injection in your local environment without writing credentials into files, run:

```bash
docker compose --env-file .env.local up --build
```

_Mechanism: `docker-compose.yaml` contains no hardcoded strings. It implicitly reads variables from `--env-file` and injects them directly into the runtime memory container._

---

## 🔄 Comparison Matrix (A/B Test Evaluation)

| Metric                      | Approach A (YAML Hybrid)                                                                                                 | Approach B (Pure TypeScript) (Current Branch)                                                                           |
| :-------------------------- | :----------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| **Readability & Structure** | 🌟 **Excellent**. Offers clear tree structures, visual comments, and alignment with modern DevOps (Docker, K8s) syntax.  | 🧪 **Fair**. Structure is buried inside application objects, making it less intuitive for non-Node.js DevOps engineers. |
| **Type Safety**             | 🧪 **Fair**. Relies on dot-notation string paths (e.g., `db.host`), meaning typos will not cause compile-time errors.    | 🌟 **Perfect**. Provides robust IDE autocompletion, type inference, and static compilation checks.                      |
| **Build Complexity**        | Requires adjusting `assets` in `nest-cli.json` to guarantee static `.yaml` files are copied to the `dist/` build output. | Zero configuration overhead. Works out of the box with standard TypeScript build processes.                             |
| **Isolation Capability**    | Included (handled via custom regex parsing prioritising `.env.local`).                                                   | Included (handled via native `dotenv.parse` object key mapping).                                                        |
