const environment = {
  API_URL: process.env.NEXT_PUBLIC_BACKEND_API_URL || "http://localhost:3000",
  AUTH_SECRET: process.env.NEXTAUTH_SECRET,
};

export default environment;
