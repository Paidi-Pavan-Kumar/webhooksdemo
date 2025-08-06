import React from 'react';
import { useUser, UserButton } from '@clerk/clerk-react';

const App = () => {
  const { user } = useUser();

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h1>Welcome {user?.firstName}</h1>
      <UserButton />
    </div>
  );
};

export default App;
