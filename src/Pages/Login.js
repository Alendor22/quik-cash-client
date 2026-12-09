import React from 'react';
import { SignIn } from '@clerk/react';

const LoginPage = () => (
  <div className="d-flex justify-content-center">
    <SignIn
      routing="path"
      path="/login"
      signUpUrl="/signup"
      fallbackRedirectUrl="/listings"
    />
  </div>
);

export default LoginPage;
