import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// One API slice for the whole app. Add endpoints with baseApi.injectEndpoints()
// in src/redux/features/<feature>/<feature>Api.ts.
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL,
    credentials: "include",
  }),
  tagTypes: [],
  endpoints: () => ({}),
});
