import React from 'react';
import ReactDOM from 'react-dom/client';
import { ClerkProvider, SignedIn, SignedOut, SignIn, RedirectToSignIn, UserButton, useUser } from '@clerk/clerk-react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

ReactDOM.createRoot(document.getElementById('root')).render(
  <ClerkProvider publishableKey={clerkPubKey}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <>
            <SignedIn><App /></SignedIn>
            <SignedOut><RedirectToSignIn /></SignedOut>
          </>
        } />
        <Route path="/login/*" element={<SignIn routing="path" path="/login" />} />
      </Routes>
    </BrowserRouter>
  </ClerkProvider>
);
