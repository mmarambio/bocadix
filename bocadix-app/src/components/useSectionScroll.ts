import { useCallback, useRef } from 'react';
import type { LayoutChangeEvent, ScrollViewInstance } from 'react-native';

/**
 * Permite saltar a una sección dentro de un ScrollView (el equivalente a los
 * links #ancla de una web), tanto en el navegador como en la app.
 */
export function useSectionScroll<K extends string>() {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const positions = useRef<Partial<Record<K, number>>>({});

  const register = useCallback(
    (key: K) => (e: LayoutChangeEvent) => {
      positions.current[key] = e.nativeEvent.layout.y;
    },
    [],
  );

  const scrollTo = useCallback((key: K) => {
    const y = positions.current[key];
    if (y !== undefined) scrollRef.current?.scrollTo({ y, animated: true });
  }, []);

  return { scrollRef, register, scrollTo };
}
