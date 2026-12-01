import type { ComponentPropsWithoutRef } from 'react';

type ButtonProps =
  | (ComponentPropsWithoutRef<'a'> & { href: string })
  | (ComponentPropsWithoutRef<'button'> & { href?: never });

export default function Button(props: ButtonProps) {
  if (props.href !== undefined) return <a {...props} />;

  const { href, ...buttonProps } = props;
  return <button {...buttonProps} />;
}
