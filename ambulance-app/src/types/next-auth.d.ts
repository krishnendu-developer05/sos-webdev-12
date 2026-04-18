import NextAuth from 'next-auth';

declare module 'next-auth' {
  interface User {
    role: 'patient' | 'driver' | 'hospital';
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: 'patient' | 'driver' | 'hospital';
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: 'patient' | 'driver' | 'hospital';
  }
}