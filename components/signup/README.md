# Signup System Components

This directory contains components for the multi-step signup flow that integrates with your existing pages (`meet-agent`, `create-account`, and `activate-plan`).

## Overview

The signup system is designed to work with your existing page structure rather than creating new step components. It uses Redux to manage state across the different signup pages.

## Components

### Existing Components

- **`SignupLayout`** - Layout wrapper for signup pages
- **`SignupHeader`** - Header component for signup pages
- **`SignupFormField`** - Reusable form field component
- **`SignupPasswordInput`** - Password input with validation
- **`SignupButton`** - Primary action button
- **`SignupGoogleButton`** - Google signup button
- **`TermsCheckbox`** - Terms and conditions checkbox
- **`SignupActionButtons`** - Navigation buttons for signup flow

### Custom Hook

- **`useSignup`** - Custom hook for easy integration with existing pages

## Usage

### 1. In Meet Agent Page (Step 1)

```tsx
import { useSignup } from "@/hooks/useSignup";

export default function MeetAgentPage() {
  const { saveAgentSetup, canProceedToAccount } = useSignup();

  const handleSubmit = async (formData) => {
    const result = await saveAgentSetup({
      agent_name: formData.agentName,
      voice_tone: formData.voiceTone,
      business_name_lookup: formData.businessName,
    });

    if (result.success) {
      // Redirect to create-account page
      router.push("/signup/create-account");
    }
  };

  return <div>{/* Your existing meet-agent form */}</div>;
}
```

### 2. In Create Account Page (Step 3)

```tsx
import { useSignup } from "@/hooks/useSignup";

export default function CreateAccountPage() {
  const { savePersonalInfo, canProceedToCheckout } = useSignup();

  const handleSubmit = async (formData) => {
    const result = await savePersonalInfo({
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone_number: formData.phone,
      password: formData.password,
    });

    if (result.success) {
      // Redirect to activate-plan page
      router.push("/signup/activate-plan");
    }
  };

  return <div>{/* Your existing create-account form */}</div>;
}
```

### 3. In Activate Plan Page (Step 4)

```tsx
import { useSignup } from "@/hooks/useSignup";

export default function ActivatePlanPage() {
  const { finishSignup, selectedPlan } = useSignup();

  const handlePlanSelected = (planId: string) => {
    // Handle plan selection
    console.log("Selected plan:", planId);
  };

  const handleCompleteSignup = async () => {
    const result = await finishSignup();
    if (result.success) {
      // Proceed to payment
      router.push("/signup/checkout");
    }
  };

  return <div>{/* Your existing activate-plan content */}</div>;
}
```

## State Management

The signup system uses Redux to manage state across pages:

- **`step1`** - Agent setup data (agent name, voice tone, business name)
- **`step3`** - Personal information (name, email, phone, password)
- **`plans`** - Available subscription plans
- **`selectedPlan`** - Currently selected subscription plan
- **`isLoading`** - Loading state for API calls
- **`error`** - Error messages
- **`isCompleted`** - Whether signup is complete

## Flow

1. **Meet Agent Page** → Collects agent setup data
2. **Create Account Page** → Collects personal information
3. **Activate Plan Page** → Select subscription plan and complete signup
4. **Checkout Page** → Process payment and redirect to dashboard

## Integration Points

- **Redux Store** - Manages signup state across pages
- **API Calls** - Handles backend communication for signup and subscription
- **Navigation** - Uses Next.js router for page transitions
- **Validation** - Client-side validation with error handling
- **State Persistence** - Data persists across page navigation

## Benefits

- **No Duplication** - Works with existing page structure
- **State Persistence** - Data flows between pages via Redux
- **Easy Integration** - Simple hook-based API
- **Error Handling** - Comprehensive error management
- **Type Safety** - Full TypeScript support

## Implementation Notes

- The system stores data from each step in Redux state
- Each page can access and modify the signup data
- Navigation between pages maintains user progress
- The `finishSignup` function combines all data and creates the account
- Subscription plans are loaded from the backend API
