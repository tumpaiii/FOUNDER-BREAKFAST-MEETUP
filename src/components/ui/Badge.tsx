import type { ComponentPropsWithoutRef } from 'react';

export default function Badge(props: ComponentPropsWithoutRef<'span'>) {
  return <span {...props} />;
}
