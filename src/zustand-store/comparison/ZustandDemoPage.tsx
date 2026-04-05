/* eslint-disable no-template-curly-in-string */
/**
 * ZUSTAND DEMO COMPONENT
 * ─────────────────────────────────────────────────────────────────────────────
 * Demonstrates every Zustand concept side-by-side with its RTK equivalent.
 * Route: /zustand-demo (dev only — see Routes.tsx)
 */

import { useEffect, type ReactNode } from 'react';
import {
  Box, Typography, Chip, Divider, Paper, Stack, Button
} from '@mui/material';
import { useShallow } from 'zustand/react/shallow';

import {
  useAuthStore,
  useUserDetailsStore,
  useAppraisalStore,
  useToasterStore,
  authSelectors,
  userDetailsSelectors,
  appraisalSelectors
} from '@/zustand-store';

import { useAppSelector, useAppDispatch } from '@/store';
import { selectIsAuthenticated, selectTokenData } from '@/slices/auth/authSelectors';
import { selectUserData, selectUserFullName } from '@/slices/userDetails/userDetailsSelectors';
import { selectActiveAppraisals } from '@/slices/appraisal/appraisalSelectors';
import { fetchUserDetailsAction } from '@/slices/userDetails';
import { ToasterReduxType } from '@/constants/enum';

// ─────────────────────────────────────────────────────────────────────────────
// Helper UI components — defined first to avoid "used before defined" errors
// ─────────────────────────────────────────────────────────────────────────────
interface ConceptCardProps {
  title: string;
  children: ReactNode;
}

function ConceptCard({ title, children }: ConceptCardProps) {
  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="subtitle1" fontWeight={600} mb={1}>{title}</Typography>
      <Stack spacing={1}>{children}</Stack>
    </Paper>
  );
}

interface RowProps {
  label: string;
  value: string;
}

function Row({ label, value }: RowProps) {
  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <Chip label={label} size="small" variant="outlined" sx={{ minWidth: 160 }} />
      <Typography variant="body2" fontFamily="monospace">{value}</Typography>
    </Stack>
  );
}

interface CodeProps {
  children: string;
}

function Code({ children }: CodeProps) {
  return (
    <Box
      component="pre"
      sx={{
        mt: 1,
        p: 1.5,
        bgcolor: 'grey.100',
        borderRadius: 1,
        fontSize: 11,
        overflow: 'auto',
        fontFamily: 'monospace',
        whiteSpace: 'pre-wrap'
      }}
    >
      {children}
    </Box>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 1: Basic state subscription
// RTK:     useAppSelector(selectIsAuthenticated)
// Zustand: useAuthStore(authSelectors.isAuthenticated)
// ─────────────────────────────────────────────────────────────────────────────
function BasicSubscription() {
  const isAuthRtk = useAppSelector(selectIsAuthenticated);
  const isAuthZustand = useAuthStore(authSelectors.isAuthenticated);

  return (
    <ConceptCard title="1. Basic State Subscription">
      <Row label="RTK" value={String(isAuthRtk)} />
      <Row label="Zustand" value={String(isAuthZustand)} />
      <Code>
        {[
          '// RTK',
          'const isAuth = useAppSelector(selectIsAuthenticated);',
          '',
          '// Zustand',
          'const isAuth = useAuthStore(authSelectors.isAuthenticated);'
        ].join('\n')}
      </Code>
    </ConceptCard>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 2: Shallow equality
// RTK:     createSelector memoizes object references
// Zustand: useShallow compares values, not references
// ─────────────────────────────────────────────────────────────────────────────
function ShallowEquality() {
  const userRtk = useAppSelector(selectUserData);
  const userZustand = useUserDetailsStore(
    useShallow((s) => ({ data: s.data, loading: s.loading }))
  );

  return (
    <ConceptCard title="2. Shallow Equality (Object Subscriptions)">
      <Row
        label="RTK fullName"
        value={userRtk ? `${userRtk.firstName} ${userRtk.lastName}` : 'null'}
      />
      <Row label="Zustand loading" value={userZustand.loading} />
      <Code>
        {[
          '// RTK — createSelector memoizes the result',
          'const user = useAppSelector(selectUserData);',
          '',
          '// Zustand — useShallow compares values, not references',
          'const { data, loading } = useUserDetailsStore(',
          '  useShallow(s => ({ data: s.data, loading: s.loading }))',
          ');'
        ].join('\n')}
      </Code>
    </ConceptCard>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 3: Async action dispatch
// RTK:     dispatch(fetchUserDetailsAction(id))
// Zustand: store.fetchUserDetails(id) — no dispatch needed
// ─────────────────────────────────────────────────────────────────────────────
function AsyncAction() {
  const dispatch = useAppDispatch();
  const handleRtk = () => dispatch(fetchUserDetailsAction('demo-id'));

  const fetchUserDetails = useUserDetailsStore((s) => s.fetchUserDetails);
  const handleZustand = () => fetchUserDetails('demo-id');

  return (
    <ConceptCard title="3. Async Action Dispatch">
      <Stack direction="row" spacing={2}>
        <Button variant="outlined" size="small" onClick={handleRtk}>
          RTK: dispatch(action)
        </Button>
        <Button variant="contained" size="small" onClick={handleZustand}>
          Zustand: store.action()
        </Button>
      </Stack>
      <Code>
        {[
          '// RTK',
          'const dispatch = useAppDispatch();',
          'dispatch(fetchUserDetailsAction(id));',
          '',
          '// Zustand',
          'const fetchUserDetails = useUserDetailsStore(s => s.fetchUserDetails);',
          'fetchUserDetails(id);'
        ].join('\n')}
      </Code>
    </ConceptCard>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 4: Derived selector
// RTK:     createSelector chains
// Zustand: plain function selector
// ─────────────────────────────────────────────────────────────────────────────
function DerivedSelector() {
  const fullNameRtk = useAppSelector(selectUserFullName);
  const fullNameZustand = useUserDetailsStore(userDetailsSelectors.fullName);
  const activeRtk = useAppSelector(selectActiveAppraisals);
  const activeZustand = useAppraisalStore(appraisalSelectors.activeAppraisals);

  return (
    <ConceptCard title="4. Derived / Computed Selectors">
      <Row label="RTK fullName" value={fullNameRtk || '(not loaded)'} />
      <Row label="Zustand fullName" value={fullNameZustand || '(not loaded)'} />
      <Row label="RTK activeAppraisals" value={String(activeRtk.length).concat(' items')} />
      <Row label="Zustand activeAppraisals" value={String(activeZustand.length).concat(' items')} />
      <Code>
        {[
          '// RTK — createSelector chain',
          'export const selectUserFullName = createSelector(',
          '  selectUserData,',
          "  (user) => user ? `${user.firstName} ${user.lastName}` : ''",
          ');',
          '',
          '// Zustand — plain function',
          'export const userDetailsSelectors = {',
          "  fullName: (s) => s.data ? `${s.data.firstName} ${s.data.lastName}` : ''",
          '};'
        ].join('\n')}
      </Code>
    </ConceptCard>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 5: Parameterized selector
// RTK:     factory function + useMemo in component
// Zustand: curried selector function
// ─────────────────────────────────────────────────────────────────────────────
function ParameterizedSelector() {
  const menuName = 'Dashboard';
  const canViewZustand = useUserDetailsStore(userDetailsSelectors.canViewMenu(menuName));

  return (
    <ConceptCard title="5. Parameterized Selector">
      <Row label={`Zustand canView(${menuName})`} value={String(canViewZustand)} />
      <Code>
        {[
          '// RTK — factory creates new selector on each render (needs useMemo)',
          'const selectCanViewMenu = (name) => createSelector(',
          '  selectUserRoleMenus,',
          "  (menus) => menus.find(m => m.menuName === name)?.canView ?? false",
          ');',
          "const canView = useAppSelector(useMemo(() => selectCanViewMenu('Dashboard'), []));",
          '',
          '// Zustand — curried function, no useMemo needed',
          'export const userDetailsSelectors = {',
          '  canViewMenu: (name) => (s) =>',
          "    s.data?.roleMenus.find(m => m.menuName === name)?.canView ?? false",
          '};',
          "const canView = useUserDetailsStore(userDetailsSelectors.canViewMenu('Dashboard'));"
        ].join('\n')}
      </Code>
    </ConceptCard>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 6: Reading state outside React (getState)
// RTK:     store.getState().auth
// Zustand: useAuthStore.getState()
// ─────────────────────────────────────────────────────────────────────────────
function GetStateOutsideReact() {
  const handleReadOutside = () => {
    const { tokenData } = useAuthStore.getState();
    const toastFn = useToasterStore.getState().showToast;
    toastFn(
      `Token: ${tokenData ? 'present' : 'null'} — read via getState() outside React`,
      ToasterReduxType.INFO
    );
  };

  return (
    <ConceptCard title="6. Reading State Outside React (getState)">
      <Button variant="outlined" size="small" onClick={handleReadOutside}>
        Read state outside React component
      </Button>
      <Code>
        {[
          '// RTK',
          "import { store } from '@/store';",
          'const tokenData = store.getState().auth.tokenData;',
          '',
          '// Zustand',
          "import { useAuthStore } from '@/zustand-store';",
          'const tokenData = useAuthStore.getState().tokenData;'
        ].join('\n')}
      </Code>
    </ConceptCard>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 7: Subscribe outside React
// RTK:     store.subscribe(listener)
// Zustand: storeName.subscribe(listener) with prev state
// ─────────────────────────────────────────────────────────────────────────────
function SubscribeOutsideReact() {
  useEffect(() => {
    const unsubscribe = useAuthStore.subscribe((state, prevState) => {
      if (state.loading !== prevState.loading) {
        // eslint-disable-next-line no-console
        console.log('[Zustand] auth loading:', prevState.loading, '→', state.loading);
      }
    });
    return unsubscribe;
  }, []);

  return (
    <ConceptCard title="7. Subscribe Outside React (store.subscribe)">
      <Typography variant="body2" color="text.secondary">
        Open console — auth loading changes are logged via subscribe()
      </Typography>
      <Code>
        {[
          '// RTK',
          'store.subscribe(() => {',
          '  const { auth } = store.getState();',
          '});',
          '',
          '// Zustand — receives prev state too',
          'useAuthStore.subscribe((state, prevState) => {',
          '  if (state.loading !== prevState.loading) {',
          "    console.log('changed:', prevState.loading, '→', state.loading);",
          '  }',
          '});'
        ].join('\n')}
      </Code>
    </ConceptCard>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 8: Reset store to initial state
// RTK:     dispatch(clearUserDetails())
// Zustand: store.clearUserDetails() — no dispatch
// ─────────────────────────────────────────────────────────────────────────────
function ResetStore() {
  const clearUserDetails = useUserDetailsStore((s) => s.clearUserDetails);
  const showToast = useToasterStore((s) => s.showToast);

  return (
    <ConceptCard title="8. Reset Store to Initial State">
      <Button
        variant="outlined"
        color="warning"
        size="small"
        onClick={() => {
          clearUserDetails();
          showToast('UserDetails store reset!', ToasterReduxType.WARNING);
        }}
      >
        Reset UserDetails Store
      </Button>
      <Code>
        {[
          '// RTK',
          'dispatch(clearUserDetails());',
          '',
          '// Zustand',
          'const clearUserDetails = useUserDetailsStore(s => s.clearUserDetails);',
          'clearUserDetails();'
        ].join('\n')}
      </Code>
    </ConceptCard>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 9: Multiple stores in one component
// RTK:     multiple useAppSelector calls (all from one global store)
// Zustand: multiple useXxxStore calls (each independent store)
// ─────────────────────────────────────────────────────────────────────────────
function MultipleStores() {
  const tokenRtk = useAppSelector(selectTokenData);
  const userRtk = useAppSelector(selectUserData);
  const activeRtk = useAppSelector(selectActiveAppraisals);

  const tokenZustand = useAuthStore(authSelectors.tokenData);
  const userZustand = useUserDetailsStore(userDetailsSelectors.data);
  const activeZustand = useAppraisalStore(appraisalSelectors.activeAppraisals);

  return (
    <ConceptCard title="9. Multiple Stores in One Component">
      <Row label="RTK token" value={tokenRtk ? 'present' : 'null'} />
      <Row label="RTK user" value={userRtk?.employeeId ?? 'null'} />
      <Row label="RTK active" value={`${activeRtk.length} appraisals`} />
      <Divider sx={{ my: 1 }} />
      <Row label="Zustand token" value={tokenZustand ? 'present' : 'null'} />
      <Row label="Zustand user" value={userZustand?.employeeId ?? 'null'} />
      <Row label="Zustand active" value={`${activeZustand.length} appraisals`} />
      <Code>
        {[
          '// RTK — all selectors hit the same global store',
          'const token  = useAppSelector(selectTokenData);',
          'const user   = useAppSelector(selectUserData);',
          'const active = useAppSelector(selectActiveAppraisals);',
          '',
          '// Zustand — each store is independent',
          'const token  = useAuthStore(authSelectors.tokenData);',
          'const user   = useUserDetailsStore(userDetailsSelectors.data);',
          'const active = useAppraisalStore(appraisalSelectors.activeAppraisals);'
        ].join('\n')}
      </Code>
    </ConceptCard>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 10: Cross-store communication (Toaster)
// RTK:     dispatch(showToast(...)) from any thunk
// Zustand: useToasterStore.getState().showToast(...) from any store
// ─────────────────────────────────────────────────────────────────────────────
function CrossStoreCommunication() {
  const showToast = useToasterStore((s) => s.showToast);
  const types = ['SUCCESS', 'ERROR', 'WARNING', 'INFO'] as const;

  return (
    <ConceptCard title="10. Cross-Store Communication (Toaster)">
      <Stack direction="row" spacing={1} flexWrap="wrap">
        {types.map((type) => (
          <Button
            key={type}
            size="small"
            variant="outlined"
            onClick={() => showToast(`Zustand ${type} toast`, ToasterReduxType[type])}
          >
            {type}
          </Button>
        ))}
      </Stack>
      <Code>
        {[
          '// RTK — dispatch from thunk',
          "dispatch(showToast({ message: '...', type: ToasterReduxType.SUCCESS }));",
          '',
          '// Zustand — call getState() from any store action',
          'const toast = (msg, type) => useToasterStore.getState().showToast(msg, type);',
          "toast('Created!', ToasterReduxType.SUCCESS);"
        ].join('\n')}
      </Code>
    </ConceptCard>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Demo Page
// ─────────────────────────────────────────────────────────────────────────────
function ZustandDemoPage() {
  return (
    <Box sx={{ p: 3, maxWidth: 900, mx: 'auto' }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Zustand vs RTK — Live Demo
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Every concept demonstrated with real store data from this HRMS application.
        See
        {' '}
        <code>src/zustand-store/comparison/RTK-vs-Zustand.ts</code>
        {' '}
        for the full guide.
      </Typography>
      <Stack spacing={2}>
        <BasicSubscription />
        <ShallowEquality />
        <AsyncAction />
        <DerivedSelector />
        <ParameterizedSelector />
        <GetStateOutsideReact />
        <SubscribeOutsideReact />
        <ResetStore />
        <MultipleStores />
        <CrossStoreCommunication />
      </Stack>
    </Box>
  );
}

export default ZustandDemoPage;
