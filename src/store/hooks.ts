import { useSelector } from 'react-redux';
import type { RootState } from './store';

/** Presenters only read the store; writes go through tasks and the domain facades. */
export const useAppSelector = useSelector.withTypes<RootState>();
