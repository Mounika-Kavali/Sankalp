import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { AppDispatch, RootState } from './index';

/**
 * Pre-typed hooks — use these everywhere instead of plain useDispatch / useSelector.
 * This gives full TypeScript inference for dispatch and state without repeating types.
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
