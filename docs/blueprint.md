# **App Name**: Agentforge Portal

## Core Features:

- Event Selection: Allow users to select between Bootcamp, Hackathon, or Combo events with dynamically updated forms.
- Dynamic Form Generation: Generate different registration forms based on the selected event type (Bootcamp, Hackathon, or Combo).
- Registration Data Storage: Store registration data in Firebase Firestore, categorizing entries into 'bootcamp_registrations' or 'hackathon_registrations' collections.
- Form Validation: Validate all required form fields on the client-side before submission to ensure data integrity.
- Payment Status Tracking: Record the payment status (pending/paid) within the Firestore database for each registration.
- Timestamp Recording: Automatically record the timestamp of each registration entry in Firestore for audit and tracking purposes.
- Team Detail Handling: For Hackathon/Combo events, correctly handle and store team details, including team members and their associated information, in Firestore.

## Style Guidelines:

- Primary color: Salesforce Blue (#00A1E0) for key interactive elements.
- Dark Heading Color: Deep blue (#032D60) for titles and important text.
- Light Background Accent: Soft blue (#EAF5FE) for info boxes and subtle highlights.
- Main Background: White (#FFFFFF) to provide a clean, enterprise-grade aesthetic.
- Font: 'Inter', a clean, enterprise UI sans-serif, for both headings and body text.
- Header: Vardhaman College logo (largest) on the left, Salesforce + Vencorpia logos on the right, following specified hierarchy. Descriptive text in small grey font below the logos.
- Cards: Use white cards with subtle borders for event selection. Content should be well-spaced and easy to read.
- Payment Section: Design a clear, non-confusing payment section that updates based on event selection with a Razorpay-style 'Proceed to Payment' button.