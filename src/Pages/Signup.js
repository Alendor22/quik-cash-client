import React from 'react';
import { SignUp } from '@clerk/react';

const Signup = () => (
  <div className="d-flex justify-content-center">
    <SignUp
      routing="path"
      path="/signup"
      signInUrl="/login"
      fallbackRedirectUrl="/listings"
    />
  </div>
);

export default Signup;
