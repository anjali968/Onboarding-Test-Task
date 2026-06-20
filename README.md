GitHub Ready Onboarding Assignment
# Multi-Step Onboarding Wizard

A simple, optimized, and responsive multi-step onboarding flow application built using **React**, **TypeScript**, **Redux Toolkit**, and **Formik**.

## Quick Start

### Clone & Install
```bash
git clone <your-repository-url>
cd react-redux-ts-onboarding
npm install

# Run local development server
npm run dev

# Check code linting
npm run lint

# Compile production build
npm run build

# React + TypeScript + Redux Robust Onboarding Wizard

A scalable, production-grade multi-step onboarding application built using **React 18**, **TypeScript**, **Redux Toolkit**, and **Formik**. This system features complete front-end security simulation, fully functional state preservation on page reloads, complex card/expiry date structural utilities, and dynamic client-side route guarding.

---

## Key Technical Highlights

* **State Management & Persistence:** Built completely around Redux Toolkit slices with structural serialization hooks mapping to `localStorage` for instantaneous step restoration on unexpected session drops.

* **Component Reuse (DRY Standard):** Created modular, decoupled global components (`InputField`, `Button`, `CardWrapper`) and injected a unified, shared `<ProfileForm />` architecture utilized across both the step wizard and live inplace profile updates on the Dashboard.

* **Flawless UI & Form UX:** Polished with Tailwind CSS micro-animations, input mask formatting utilities, dynamic lucide vectors, CVV security toggle switches, and an interactive list preference scroll block equipped with hover metadata tooltips.

* **Strict Route Protection:** Implemented an enterprise-level state validation router to prevent direct URL skips or navigation to subsequent stages before baseline prerequisites are satisfied.

---

## Architectural Layout

```bash
src/
├── common/             # Reusable global atomic building blocks
│   ├── Button.tsx
│   ├── CardWrapper.tsx
│   ├── InputField.tsx
│   └── WizardHeader.tsx
├── components/         # Independent screen modules per onboarding step
│   ├── Login.tsx
│   ├── Step1Profile.tsx
│   ├── Step2Songs.tsx
│   ├── Step3Payment.tsx
│   └── SuccessAndHome.tsx
├── routes/             # Client-side router protection and stage access guards
│   └── ProtectedRoute.tsx
├── shared/             # Cross-modular shared elements (DRY Profile configuration)
│   └── ProfileForm.tsx
├── store/              # Centralized global Redux state & persistent slice slices
│   ├── index.ts
│   └── onboardingSlice.ts
├── styles/             # Application layout layer and core tailwind styling setup
│   └── globals.css
└── utils/              # Structural validation schema records and helper engines
    ├── helper.ts
    └── validationSchemas.ts