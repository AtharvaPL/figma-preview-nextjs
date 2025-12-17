```typescript
// app/login/page.tsx
// This file implements the Login Screen based on the provided design data.

'use client'; // This page needs client-side interactivity for form inputs and state management.

import { useState, FormEvent } from 'react';
import Head from 'next/head'; // Used for dynamic page metadata (though static metadata is preferred for App Router)

// --- Reusable UI Components ---

/**
 * @typedef {Object} InputProps
 * @property {string} label - The label for the input field.
 * @property {string} id - A unique ID for the input, used to associate with the label.
 * @property {string} name - The name attribute for the input, useful for form submission.
 * @property {string} type - The HTML input type (e.g., 'text', 'email', 'password').
 * @property {string} value - The current value of the input.
 * @property {(e: React.ChangeEvent<HTMLInputElement>) => void} onChange - Callback function for input value changes.
 * @property {string} [placeholder] - Optional placeholder text for the input.
 * @property {boolean} [required] - Optional boolean to indicate if the input is required.
 */
interface InputProps {
  label: string;
  id: string;
  name: string;
  type: React.HTMLInputTypeAttribute; // More specific type for input 'type'
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
}

/**
 * A reusable input component with a label.
 * @param {InputProps} props - The properties for the Input component.
 */
const Input: React.FC<InputProps> = ({ label, id, name, type, value, onChange, placeholder, required = false }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label htmlFor={id} className="text-sm font-medium text-gray-700 sr-only">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder || label}
        required={required}
        aria-label={label}
        aria-required={required}
        className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm
                   transition duration-150 ease-in-out placeholder-gray-400 focus:placeholder-transparent"
      />
    </div>
  );
};

/**
 * @typedef {Object} ButtonProps
 * @property {string} children - The text content of the button.
 * @property {() => void} onClick - Callback function when the button is clicked.
 * @property {'button' | 'submit' | 'reset'} [type] - The type attribute of the button. Defaults to 'button'.
 * @property {boolean} [disabled] - Optional boolean to disable the button.
 */
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

/**
 * A reusable button component.
 * @param {ButtonProps} props - The properties for the Button component.
 */
const Button: React.FC<ButtonProps> = ({ children, onClick, type = 'button', disabled = false }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
      className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white
        ${disabled ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'}
        transition duration-150 ease-in-out`}
    >
      {children}
    </button>
  );
};

// --- Page-specific Metadata (Static metadata is preferred for App Router) ---
// This metadata will be automatically picked up by Next.js if defined in a layout.tsx or page.tsx
export const metadata = {
  title: 'Login - Welcome Back',
  description: 'Log in to your account to continue.',
};

/**
 * LoginScreen component for the Login page.
 * Implements the design data provided, using Next.js, React, TypeScript, and Tailwind CSS.
 */
const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handles the form submission event.
   * This is a client-side function that prevents default form submission,
   * simulates an API call, and handles loading/error states.
   * @param {FormEvent} event - The form submission event.
   */
  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault(); // Prevent default browser form submission
    setError(null);
    setLoading(true);

    // Simulate an API call
    try {
      // In a real application, you would send email/password to an authentication endpoint.
      // e.g., const response = await fetch('/api/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      // const data = await response.json();
      // if (!response.ok) throw new Error(data.message || 'Login failed');

      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

      if (email === 'test@example.com' && password === 'password123') {
        console.log('Login successful:', { email, password });
        // Redirect to a dashboard or home page upon successful login
        // router.push('/dashboard');
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    // Main container for the login screen.
    // Uses flexbox to center the content vertically and horizontally, and provides responsive padding.
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>

      {/* Login form container */}
      {/* Defines layout, spacing, background, shadow, and max-width for responsiveness. */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 p-6 sm:p-8 bg-white rounded-lg shadow-xl w-full max-w-sm md:max-w-md
                   transform transition-all duration-300 ease-in-out scale-95 md:scale-100"
        aria-labelledby="login-heading"
      >
        <h2 id="login-heading" className="text-3xl font-extrabold text-gray-900 text-center mb-4 mt-2">
          Welcome Back
        </h2>

        {error && (
          <div
            className="p-3 text-sm text-red-700 bg-red-100 rounded-md border border-red-200"
            role="alert"
            aria-live="assertive"
          >
            {error}
          </div>
        )}

        {/* Email Input */}
        <Input
          label="Email"
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />

        {/* Password Input */}
        <Input
          label="Password"
          id="password"
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />

        {/* Login Button */}
        <Button type="submit" disabled={loading}>
          {loading ? 'Logging In...' : 'Login'}
        </Button>
      </form>

      {/* Optional: Add a link to sign up or reset password */}
      <div className="mt-4 text-sm text-gray-600">
        Don't have an account?{' '}
        <a href="/signup" className="font-medium text-blue-600 hover:text-blue-500 focus:outline-none focus:underline">
          Sign Up
        </a>
      </div>
    </div>
  );
};

export default LoginScreen;
```