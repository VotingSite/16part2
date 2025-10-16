// Lightweight stub for supabase to prevent runtime errors while migrating to Firebase.
// This provides minimal no-op methods used across the app. Replace with real Firebase implementations later.

type AnyObj = Record<string, any>;

function noopPromise(result: any = null) {
  return Promise.resolve({ data: result, error: null });
}

export const supabase = {
  from: (table: string) => ({
    select: (_q?: any) => noopPromise([]),
    insert: (_payload: any) => noopPromise({}),
    update: (_payload: any) => noopPromise({}),
    delete: () => noopPromise({}),
    eq: () => ({ select: () => noopPromise([]) }),
    order: () => ({ limit: () => noopPromise([]) }),
  }),
  auth: {
    getUser: async () => ({ data: null, error: null }),
    signInWithPassword: async (_: AnyObj) => ({ data: null, error: null }),
    signUp: async (_: AnyObj) => ({ data: null, error: null }),
  },
  functions: {
    invoke: async (_name: string, _opts?: AnyObj) => ({ data: null, error: null }),
  },
};
