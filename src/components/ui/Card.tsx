import type { ComponentPropsWithoutRef } from 'react';

export default function Card(props: ComponentPropsWithoutRef<'article'>) {
  return <article {...props} />;
}
