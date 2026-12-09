'use client';

import { cn } from '@/lib/utils';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import React, {
  createContext,
  isValidElement,
  type ReactNode,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

// Improved TypeScript interfaces with more specific types
interface TabContextType {
  activeTab: string;
  setActiveTab: (value: string) => void;
  wobbly: boolean;
  hover: boolean;
  defaultValue: string;
  prevIndex: number;
  setPrevIndex: (value: number) => void;
  tabsOrder: string[];
  indicator: React.RefObject<HTMLSpanElement | null>;
  previousBounds: React.RefObject<DOMRect | null>;
}

const TabContext = createContext<TabContextType | undefined>(undefined);

// Custom hook with memoization
export const useTabs = () => {
  const context = useContext(TabContext);
  if (!context) {
    throw new Error('useTabs must be used within a TabsProvider');
  }
  return context;
};

// Props interfaces with more specific types
interface TabsProviderProps {
  children: ReactNode;
  defaultValue: string;
  wobbly?: boolean;
  hover?: boolean;
}

interface TabsBtnProps {
  children: ReactNode;
  className?: string;
  value: string;
}

interface TabsContentProps {
  children: ReactNode;
  className?: string;
  value: string;
  yValue?: boolean;
}

export const TabsProvider: React.FC<TabsProviderProps> = React.memo(
  ({ children, defaultValue, wobbly = true, hover = false }) => {
    const indicator = useRef<HTMLSpanElement>(null);
    const previousBounds = useRef<DOMRect>(null);
    // Use useCallback to memoize state setters
    const [activeTab, setActiveTab] = useState(defaultValue);
    const [prevIndex, setPrevIndex] = useState(0);

    // Memoize tabs order to prevent unnecessary recalculations
    const tabsOrder = useMemo(() => {
      return React.Children.toArray(children)
        .filter((child) => isValidElement(child) && child.type === TabsContent)
        .map((child) => (child as React.ReactElement<any>).props.value);
    }, [children]);

    // Memoize context value to prevent unnecessary re-renders
    const contextValue = useMemo(
      () => ({
        activeTab,
        setActiveTab,
        wobbly,
        hover,
        defaultValue,
        setPrevIndex,
        prevIndex,
        tabsOrder,
        indicator,
        previousBounds,
      }),
      [activeTab, setActiveTab, wobbly, hover, defaultValue, prevIndex, tabsOrder]
    );

    return (
      <TabContext.Provider value={contextValue}>
        {children}
      </TabContext.Provider>
    );
  }
);

// Memoized TabsBtn component
export const TabsBtn: React.FC<TabsBtnProps> = React.memo(({ children, className, value }) => {
  const { activeTab, setPrevIndex, setActiveTab, hover, wobbly, tabsOrder, indicator, previousBounds } =
    useTabs();
  const active = activeTab === value;
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (!active) return;
    const pill = indicator.current;
    const from = previousBounds.current;
    previousBounds.current = null;
    if (!pill || !from || reducedMotion) return;

    const to = pill.getBoundingClientRect();
    const start = {
      left: `${from.left - to.left}px`,
      top: `${from.top - to.top}px`,
      width: `${from.width}px`,
      height: `${from.height}px`,
    };
    const end = { left: '0px', top: '0px', width: `${to.width}px`, height: `${to.height}px` };

    const leftDelta = to.left - from.left;
    const rightDelta = to.right - from.right;
    const sameRow = Math.abs(from.top - to.top) < 1;
    const movingRight = leftDelta > 1 && rightDelta > 1;
    const movingLeft = leftDelta < -1 && rightDelta < -1;
    const separateBounds = from.right <= to.left || from.left >= to.right;
    const shouldStretch = wobbly && sameRow && separateBounds && (movingRight || movingLeft);

    // Give the leading edge a head start. If the pill already spans the
    // destination after a fast reversal, let both edges settle immediately.
    const keyframes = shouldStretch
      ? [
          start,
          ...[0.25, 0.75].map((offset) => {
            const leading = offset / 0.75;
            const trailing = (offset - 0.25) / 0.75;
            const left = from.left + leftDelta * (movingRight ? trailing : leading);
            const right = from.right + rightDelta * (movingRight ? leading : trailing);
            return { ...end, left: `${left - to.left}px`, width: `${right - left}px`, offset };
          }),
          end,
        ]
      : [start, end];

    const animation = pill.animate(keyframes, {
      duration: shouldStretch ? 360 : 200,
      easing: 'ease-in-out',
    });

    return () => animation.cancel();
  }, [active, indicator, previousBounds, reducedMotion, wobbly]);

  // Use useCallback to memoize the click handler
  const handleClick = useCallback(() => {
    if (active) return;
    previousBounds.current = indicator.current?.getBoundingClientRect() ?? null;
    setPrevIndex(tabsOrder.indexOf(activeTab));
    setActiveTab(value);
  }, [active, previousBounds, indicator, setPrevIndex, tabsOrder, activeTab, setActiveTab, value]);

  return (
    <motion.button
      type='button'
      aria-pressed={activeTab === value}
      className={cn(`cursor-pointer 2xl:p-2 p-2 2xl:px-4 px-2 rounded-md relative`, className)}
      onFocus={() => hover && handleClick()}
      onMouseEnter={() => hover && handleClick()}
      onClick={handleClick}
    >
      {children}

      {active && (
        <span
          ref={indicator}
          aria-hidden='true'
          data-tab-indicator=''
          className='pointer-events-none absolute left-0 top-0 z-1 h-full w-full rounded-md bg-card dark:bg-secondary'
        />
      )}
    </motion.button>
  );
});

// Memoized TabsContent component
export const TabsContent: React.FC<TabsContentProps> = React.memo(
  ({ children, className, value, yValue }) => {
    const { activeTab, tabsOrder, prevIndex } = useTabs();

    // Memoize direction calculation
    const isForward = useMemo(
      () => tabsOrder.indexOf(activeTab) > prevIndex,
      [tabsOrder, activeTab, prevIndex]
    );

    return (
      <AnimatePresence mode='popLayout'>
        {activeTab === value && (
          <motion.div
            initial={{ opacity: 0, y: yValue ? (isForward ? 10 : -10) : 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: yValue ? (isForward ? -50 : 50) : 0 }}
            transition={{
              duration: 0.3,
              ease: 'easeInOut',
              delay: 0.5,
            }}
            className={cn('p-2 px-4 rounded-md relative', className)}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);

// Add display names for better debugging
TabsProvider.displayName = 'TabsProvider';
TabsBtn.displayName = 'TabsBtn';
TabsContent.displayName = 'TabsContent';
