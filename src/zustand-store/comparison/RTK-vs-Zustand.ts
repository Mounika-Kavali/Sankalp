/* eslint-disable max-len */
/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * RTK vs ZUSTAND — COMPLETE COMPARISON GUIDE
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * This file is a living reference document for expert developers migrating
 * from Redux Toolkit (RTK) to Zustand in this HRMS application.
 *
 * Every concept is mapped 1-to-1 between RTK and Zustand with real code
 * from this codebase.
 * ═══════════════════════════════════════════════════════════════════════════════
 */

// ─────────────────────────────────────────────────────────────────────────────
// 1. STORE SETUP
// ─────────────────────────────────────────────────────────────────────────────

/**
 * RTK (src/store/index.tsx):
 * ─────────────────────────
 * import { configureStore } from '@reduxjs/toolkit';
 * import rootReducer from './rootReducer';
 *
 * export const store = configureStore({
 *   reducer: rootReducer,
 *   middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(reduxLogger),
 *   devTools: { name: 'HRMS', maxAge: 50 }
 * });
 *
 * RTK (src/store/rootReducer.tsx):
 * ─────────────────────────────────
 * const rootReducer = combineReducers({
 *   auth: authReducer,
 *   userDetails: userDetailsReducer,
 *   appraisal: appraisalReducer,
 *   // ... 8 more reducers
 * });
 *
 * ZUSTAND (src/zustand-store/stores/authStore.ts):
 * ─────────────────────────────────────────────────
 * export const useAuthStore = create<AuthStore>()(
 *   devtools(persist(logger(immer((set) => ({ ...state, ...actions })),
 * 'AuthStore'), { name: 'hrms-auth' }), { name: 'HRMS/AuthStore' })
 * );
 *
 * KEY DIFFERENCES:
 *  - RTK: ONE global store with combineReducers
 *  - Zustand: MANY independent stores, no combineReducers needed
 *  - RTK: Provider wrapping required in main.tsx
 *  - Zustand: NO Provider needed (stores are module-level singletons)
 *  - RTK: Boilerplate: store + rootReducer + hooks files
 *  - Zustand: Each store is self-contained in one file
 */

// ─────────────────────────────────────────────────────────────────────────────
// 2. ASYNC ACTIONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * RTK (src/slices/auth/authActions.ts):
 * ──────────────────────────────────────
 * export const authTokenAction = createAsyncThunk<JWTPayload, string>(
 *   'auth/generateToken',
 *   async (msIdToken, { dispatch, rejectWithValue }) => {
 *     try {
 *       const response = await httpService.post('/generate-token', { token: msIdToken });
 *       return decodeJwt(response.data.data.newToken);
 *     } catch (err) {
 *       dispatch(showToast({ message: ..., type: ... }));
 *       return rejectWithValue(errorMessage);
 *     }
 *   }
 * );
 *
 * RTK (src/slices/auth/authReducers.ts):
 * ──────────────────────────────────────
 * builder
 *   .addCase(authTokenAction.pending, (state) => ({ ...state, loading: 'pending' }))
 *   .addCase(authTokenAction.fulfilled, (state, action) => ({ ...state, tokenData: action.payload }))
 *   .addCase(authTokenAction.rejected, (state, action) => ({ ...state, error: action.payload }));
 *
 * ZUSTAND (src/zustand-store/stores/authStore.ts):
 * ─────────────────────────────────────────────────
 * generateToken: async (msIdToken) => {
 *   set((state) => { state.loading = 'pending'; state.error = null; });
 *   try {
 *     const response = await httpService.post('/generate-token', { token: msIdToken });
 *     set((state) => { state.loading = 'succeeded'; state.tokenData = decodeJwt(response.data.data.newToken); });
 *   } catch (err) {
 *     set((state) => { state.loading = 'failed'; state.error = errorMsg; });
 *   }
 * }
 *
 * KEY DIFFERENCES:
 *  - RTK: 3 lifecycle states (pending/fulfilled/rejected) handled automatically
 *  - Zustand: You manually set loading states — more control, more code
 *  - RTK: Actions and reducers are SEPARATE files
 *  - Zustand: Action + state update in ONE function
 *  - RTK: rejectWithValue for typed error propagation
 *  - Zustand: Just throw or return null — simpler but less structured
 *  - RTK: dispatch(action) from components
 *  - Zustand: Call store action directly: store.generateToken(id)
 */

// ─────────────────────────────────────────────────────────────────────────────
// 3. SELECTORS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * RTK (src/slices/auth/authSelectors.ts):
 * ─────────────────────────────────────────
 * const selectAuthState = (state: RootState) => state.auth;
 *
 * export const selectIsAuthenticated = createSelector(
 *   selectTokenData,
 *   (token) => token !== null
 * );
 *
 * // Usage in component:
 * const isAuthenticated = useAppSelector(selectIsAuthenticated);
 *
 * ZUSTAND (src/zustand-store/stores/authStore.ts):
 * ─────────────────────────────────────────────────
 * export const authSelectors = {
 *   isAuthenticated: (s: AuthStore) => s.tokenData !== null,
 * };
 *
 * // Usage in component:
 * const isAuthenticated = useAuthStore(authSelectors.isAuthenticated);
 *
 * KEY DIFFERENCES:
 *  - RTK: createSelector (reselect) for memoization — needed because useSelector
 *         re-runs on EVERY state change
 *  - Zustand: useStore(selector) only re-renders when the SELECTED VALUE changes
 *             (built-in subscription optimization — no reselect needed for primitives)
 *  - RTK: Selectors need RootState type
 *  - Zustand: Selectors only need the store's own type
 *  - RTK: Parameterized selectors need factory functions + useMemo in components
 *  - Zustand: Parameterized selectors are just curried functions
 *
 * MEMOIZATION NOTE:
 *  For object/array selectors in Zustand, use useShallow() to prevent
 *  re-renders when reference changes but values are equal:
 *
 *  const { data, loading } = useAuthStore(useShallow(s => ({ data: s.data, loading: s.loading })));
 */

// ─────────────────────────────────────────────────────────────────────────────
// 4. MIDDLEWARE
// ─────────────────────────────────────────────────────────────────────────────

/**
 * RTK (src/middlewares/reduxLogger.ts):
 * ──────────────────────────────────────
 * const reduxLogger: Middleware = (storeAPI) => (next) => (action) => {
 *   console.group(`[Redux] ${action.type}`);
 *   console.log('prev state:', storeAPI.getState());
 *   const result = next(action);
 *   console.log('next state:', storeAPI.getState());
 *   console.groupEnd();
 *   return result;
 * };
 *
 * // Added to store:
 * configureStore({ middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(reduxLogger) })
 *
 * ZUSTAND (src/zustand-store/middleware/logger.middleware.ts):
 * ─────────────────────────────────────────────────────────────
 * const loggerImpl = (config, name) => (set, get, store) =>
 *   config((...args) => {
 *     console.log('prev state:', get());
 *     set(...args);
 *     console.log('next state:', get());
 *   }, get, store);
 *
 * // Applied per-store:
 * create(devtools(logger(immer(storeCreator), 'StoreName')))
 *
 * KEY DIFFERENCES:
 *  - RTK: Middleware intercepts ACTIONS (action.type is the key)
 *  - Zustand: Middleware wraps the SET function (no action type concept)
 *  - RTK: One middleware for ALL slices
 *  - Zustand: Middleware applied per-store (more granular control)
 *  - RTK: Built-in devtools via configureStore
 *  - Zustand: devtools() middleware wraps each store individually
 */

// ─────────────────────────────────────────────────────────────────────────────
// 5. PERSISTENCE
// ─────────────────────────────────────────────────────────────────────────────

/**
 * RTK: No built-in persistence. Requires redux-persist library:
 * ──────────────────────────────────────────────────────────────
 * import { persistReducer, persistStore } from 'redux-persist';
 * import storage from 'redux-persist/lib/storage';
 *
 * const persistConfig = { key: 'root', storage, whitelist: ['auth'] };
 * const persistedReducer = persistReducer(persistConfig, rootReducer);
 * export const store = configureStore({ reducer: persistedReducer });
 * export const persistor = persistStore(store);
 *
 * // In main.tsx:
 * <PersistGate loading={null} persistor={persistor}>
 *   <App />
 * </PersistGate>
 *
 * ZUSTAND: Built-in persist middleware:
 * ──────────────────────────────────────
 * create(persist(storeCreator, {
 *   name: 'hrms-auth',
 *   partialize: (state) => ({ tokenData: state.tokenData }) // only persist what you need
 * }))
 *
 * KEY DIFFERENCES:
 *  - RTK: Needs redux-persist (extra dependency) + PersistGate component
 *  - Zustand: persist() is built-in, no extra dependency, no Provider needed
 *  - RTK: Persists entire slice or uses whitelist/blacklist
 *  - Zustand: partialize() gives fine-grained control over what's persisted
 */

// ─────────────────────────────────────────────────────────────────────────────
// 6. READING STATE OUTSIDE REACT (Non-component code)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * RTK (src/components/ToastProvider.tsx):
 * ─────────────────────────────────────────
 * // Needed a ToastProvider component + store.subscribe() bridge
 * useEffect(() => {
 *   const unsubscribe = store.subscribe(() => {
 *     const { toaster } = store.getState();
 *     if (toaster.isVisible) showHotToast(toaster.message, ...);
 *   });
 *   return unsubscribe;
 * }, []);
 *
 * ZUSTAND (src/zustand-store/stores/toasterStore.ts):
 * ─────────────────────────────────────────────────────
 * // Called once at app startup — no React component needed
 * export const initToasterSubscription = () =>
 *   useToasterStore.subscribe((state) => {
 *     if (state.isVisible) showHotToast(state.message, ...);
 *   });
 *
 * // In main.tsx:
 * initToasterSubscription();
 *
 * KEY DIFFERENCES:
 *  - RTK: store.getState() and store.subscribe() work outside React
 *  - Zustand: storeName.getState() and storeName.subscribe() — same API, simpler
 *  - RTK: Needed a React Provider component to bridge Redux → side effects
 *  - Zustand: Direct subscription, no Provider needed
 */

// ─────────────────────────────────────────────────────────────────────────────
// 7. CROSS-STORE COMMUNICATION
// ─────────────────────────────────────────────────────────────────────────────

/**
 * RTK (src/slices/appraisal/appraisalActions.ts):
 * ─────────────────────────────────────────────────
 * // dispatch another slice's action from inside a thunk
 * export const createAppraisalAction = createAsyncThunk('appraisal/create',
 *   async (assignedTo, { dispatch }) => {
 *     await httpService.post(empAppraisalAPI, { assignedTo });
 *     dispatch(showToast({ message: '...', type: ToasterReduxType.SUCCESS }));
 *     dispatch(fetchAllAppraisalsAction()); // call another action
 *   }
 * );
 *
 * ZUSTAND (src/zustand-store/stores/appraisalStore.ts):
 * ──────────────────────────────────────────────────────
 * // Import the other store and call getState() directly
 * import { useToasterStore } from './toasterStore';
 *
 * const toast = (message, type) => useToasterStore.getState().showToast(message, type);
 *
 * createAppraisal: async (assignedTo) => {
 *   await httpService.post(empAppraisalAPI, { assignedTo });
 *   toast('Appraisal created', ToasterReduxType.SUCCESS);
 *   await get().fetchAllAppraisals(); // call own store action via get()
 * }
 *
 * KEY DIFFERENCES:
 *  - RTK: dispatch() is the only way to trigger cross-slice effects
 *  - Zustand: Import any store and call .getState().action() directly
 *  - RTK: Circular imports between slices are a common problem
 *  - Zustand: Same circular import risk — solved by importing only getState()
 *  - RTK: get() equivalent is getState() inside thunks
 *  - Zustand: get() is the second argument to the store creator
 */

// ─────────────────────────────────────────────────────────────────────────────
// 8. IMMER INTEGRATION
// ─────────────────────────────────────────────────────────────────────────────

/**
 * RTK: Immer is BUILT-IN — all reducers use mutable syntax automatically
 * ──────────────────────────────────────────────────────────────────────
 * .addCase(fetchUserDetailsAction.fulfilled, (state, action) => {
 *   state.loading = 'succeeded';  // mutable — Immer handles it
 *   state.data = action.payload;
 * })
 *
 * ZUSTAND: Immer is OPT-IN via immer() middleware
 * ─────────────────────────────────────────────────
 * create(immer((set) => ({
 *   fetchUserDetails: async (id) => {
 *     set((state) => {
 *       state.loading = 'succeeded'; // mutable — same as RTK
 *       state.data = response.data;
 *     });
 *   }
 * })))
 *
 * // Without immer, you must spread:
 * set((state) => ({ ...state, loading: 'succeeded', data: response.data }))
 *
 * KEY DIFFERENCES:
 *  - RTK: Immer always on — no choice
 *  - Zustand: Immer is optional — you can use it per-store
 *  - Both: Same mutable syntax inside the updater function
 */

// ─────────────────────────────────────────────────────────────────────────────
// 9. DEVTOOLS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * RTK (src/store/index.tsx):
 * ───────────────────────────
 * configureStore({ devTools: { name: 'HRMS', maxAge: 50 } })
 * // Shows ONE store in Redux DevTools with all slices as sub-trees
 *
 * ZUSTAND:
 * ─────────
 * create(devtools(storeCreator, { name: 'HRMS/AuthStore' }))
 * // Each store appears as a SEPARATE entry in Redux DevTools
 *
 * KEY DIFFERENCES:
 *  - RTK: Single DevTools entry, all state in one tree
 *  - Zustand: Multiple DevTools entries (one per store) — easier to isolate
 *  - Both: Time-travel debugging works the same way
 *  - Zustand: Action names in DevTools are the function names (less descriptive than RTK's 'auth/generateToken')
 */

// ─────────────────────────────────────────────────────────────────────────────
// 10. FILE STRUCTURE COMPARISON
// ─────────────────────────────────────────────────────────────────────────────

/**
 * RTK (for auth feature — 6 files):
 * ────────────────────────────────────
 * src/slices/auth/
 *   authSlice.ts       ← createSlice, initialState, sync reducers
 *   authActions.ts     ← createAsyncThunk definitions
 *   authReducers.ts    ← extraReducers builder cases
 *   authSelectors.ts   ← createSelector definitions
 *   authTypes.ts       ← TypeScript interfaces
 *   index.ts           ← barrel export
 *
 * src/store/
 *   index.tsx          ← configureStore
 *   rootReducer.tsx    ← combineReducers
 *   hooks.ts           ← useAppDispatch, useAppSelector
 *
 * ZUSTAND (for auth feature — 1 file):
 * ──────────────────────────────────────
 * src/zustand-store/stores/
 *   authStore.ts       ← state + actions + selectors + types (all in one)
 *
 * src/zustand-store/
 *   index.ts           ← barrel export
 *   hooks/useZustandStores.ts  ← typed hooks
 *   middleware/logger.middleware.ts
 *   types/shared.types.ts
 *
 * TOTAL FILES:
 *  RTK:     ~60 files across slices/ + store/
 *  Zustand: ~15 files in zustand-store/
 */

// ─────────────────────────────────────────────────────────────────────────────
// 11. PROS AND CONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * ┌─────────────────────────────────────────────────────────────────────────┐
 * │                    REDUX TOOLKIT (RTK)                                  │
 * ├──────────────────────────────┬──────────────────────────────────────────┤
 * │ PROS                         │ CONS                                     │
 * ├──────────────────────────────┼──────────────────────────────────────────┤
 * │ ✅ Structured & opinionated  │ ❌ High boilerplate (6 files per slice)  │
 * │ ✅ Excellent DevTools        │ ❌ Requires Provider in component tree   │
 * │ ✅ createAsyncThunk lifecycle│ ❌ combineReducers = single global store │
 * │ ✅ Immer built-in            │ ❌ Verbose selector setup (reselect)     │
 * │ ✅ RTK Query for server state│ ❌ Steep learning curve for beginners    │
 * │ ✅ Industry standard         │ ❌ Bundle size: ~47KB (RTK + react-redux)│
 * │ ✅ Great TypeScript support  │ ❌ Persistence needs redux-persist       │
 * │ ✅ Predictable action flow   │ ❌ Cross-slice dispatch is verbose       │
 * └──────────────────────────────┴──────────────────────────────────────────┘
 *
 * ┌─────────────────────────────────────────────────────────────────────────┐
 * │                         ZUSTAND                                         │
 * ├──────────────────────────────┬──────────────────────────────────────────┤
 * │ PROS                         │ CONS                                     │
 * ├──────────────────────────────┼──────────────────────────────────────────┤
 * │ ✅ Minimal boilerplate       │ ❌ No enforced structure (can get messy) │
 * │ ✅ No Provider needed        │ ❌ No built-in async lifecycle tracking  │
 * │ ✅ Tiny bundle: ~1KB         │ ❌ DevTools less descriptive (no types)  │
 * │ ✅ Built-in persistence      │ ❌ No RTK Query equivalent               │
 * │ ✅ Works outside React       │ ❌ Smaller ecosystem/community           │
 * │ ✅ Simple cross-store calls  │ ❌ Immer is opt-in (easy to forget)      │
 * │ ✅ Flexible middleware        │ ❌ Testing requires more setup           │
 * │ ✅ Shallow equality built-in │ ❌ Less opinionated = team inconsistency │
 * └──────────────────────────────┴──────────────────────────────────────────┘
 *
 * WHEN TO USE RTK:
 *  - Large teams needing enforced conventions
 *  - Complex server state (use RTK Query)
 *  - Apps with complex action flows / middleware chains
 *  - When DevTools time-travel is critical for debugging
 *
 * WHEN TO USE ZUSTAND:
 *  - Small-to-medium apps or feature-isolated state
 *  - When bundle size matters
 *  - When you want minimal setup
 *  - Client-only state (UI state, filters, modals)
 *  - When you need state outside React (services, utils)
 */

// ─────────────────────────────────────────────────────────────────────────────
// 12. MIGRATION STRATEGY (RTK → Zustand)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * STEP 1: Install Zustand
 * ────────────────────────
 * npm install zustand
 *
 * STEP 2: Create parallel store structure
 * ─────────────────────────────────────────
 * Keep src/slices/ intact. Create src/zustand-store/ alongside it.
 * This is exactly what this codebase does — both implementations coexist.
 *
 * STEP 3: Migrate slice by slice (start with simple ones)
 * ─────────────────────────────────────────────────────────
 * Order: toaster → auth → userDetails → reports → employeePerformance
 *        → employeeDetails → event → objective → competency → appraisal
 *
 * STEP 4: Replace useAppSelector + useAppDispatch in components
 * ──────────────────────────────────────────────────────────────
 * BEFORE (RTK):
 *   const dispatch = useAppDispatch();
 *   const userData = useAppSelector(selectUserData);
 *   const loading = useAppSelector(selectUserDetailsLoading);
 *   useEffect(() => { dispatch(fetchUserDetailsAction(id)); }, [id]);
 *
 * AFTER (Zustand):
 *   const { data: userData, loading } = useUserDetailsState();
 *   const { fetchUserDetails } = useUserDetailsActions();
 *   useEffect(() => { fetchUserDetails(id); }, [id]);
 *
 * STEP 5: Replace Provider in main.tsx
 * ──────────────────────────────────────
 * BEFORE:
 *   <Provider store={store}>
 *     <ToastProvider>
 *       <App />
 *     </ToastProvider>
 *   </Provider>
 *
 * AFTER:
 *   initToasterSubscription(); // call once before render
 *   <App />  // No Provider needed
 *
 * STEP 6: Remove RTK files
 * ─────────────────────────
 * Once all components are migrated:
 *   - Delete src/slices/
 *   - Delete src/store/
 *   - Delete src/middlewares/reduxLogger.ts
 *   - Remove react-redux, @reduxjs/toolkit from package.json
 *   - Remove <Provider> from main.tsx
 *   - Remove <ToastProvider> (replaced by initToasterSubscription)
 *
 * STEP 7: Update imports
 * ───────────────────────
 * Replace all:
 *   import { useAppSelector, useAppDispatch } from '@/store';
 *   import { selectXxx } from '@/slices/xxx/xxxSelectors';
 *   import { xxxAction } from '@/slices/xxx/xxxActions';
 *
 * With:
 *   import { useXxxState, useXxxActions } from '@/zustand-store';
 *
 * ESTIMATED EFFORT FOR THIS CODEBASE:
 *  - Store files:     DONE (this PR)
 *  - Component updates: ~40 components × 15 min = ~10 hours
 *  - Testing:         ~5 hours
 *  - Cleanup:         ~2 hours
 *  Total: ~17 hours for full migration
 */

export {};
