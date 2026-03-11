'use client';

import { useAuth, useClerk } from '@clerk/nextjs';
import { redirect } from 'next/dist/server/api-utils';
import router from 'next/router';
import { useEffect } from 'react';

export default function Dashboard() {
  const { isLoaded, userId } = useAuth();
  const clerk = useClerk();

  useEffect(() => {
    if (isLoaded && !userId) {
      clerk.openSignIn();
       //router.push('/'); // Redirect to home if not authenticated
    }
  }, [isLoaded, userId, clerk]);

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return <h1>Dashboard</h1>;
}