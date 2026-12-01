import type { ComponentPropsWithoutRef } from 'react';

export default function Modal(props: ComponentPropsWithoutRef<'dialog'>) {
  return <dialog {...props} />;
}
