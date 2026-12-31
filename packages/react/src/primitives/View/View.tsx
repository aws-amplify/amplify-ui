import * as React from 'react';
import { useStyles } from '../shared/styleUtils';
import { primitiveWithForwardRef } from '../utils/primitiveWithForwardRef';
import type {
  BaseTableCellProps,
  BaseViewProps,
  ForwardRefPrimitive,
  Primitive,
  ViewProps,
} from '../types';

const normalizeTableCellSpans = (
  as: React.ElementType,
  props: Partial<BaseViewProps>
) => {
  if (as !== 'td' && as !== 'th') return props;

  // Map table spans after useStyles has consumed rowSpan for CSS Grid.
  const { colspan, rowspan, ...rest }: BaseTableCellProps = props;
  return { colSpan: colspan, rowSpan: rowspan, ...rest };
};

const ViewPrimitive: Primitive<ViewProps, 'div'> = (
  {
    as = 'div',
    children,
    testId,
    ariaLabel,
    isDisabled,
    style,
    inert,
    ...rest
  },
  ref
) => {
  const { propStyles, nonStyleProps } = useStyles(rest, style);

  return React.createElement(
    as,
    {
      'aria-label': ariaLabel,
      'data-testid': testId,
      disabled: isDisabled,
      ref,
      inert: inert ? '' : null,
      style: propStyles,
      ...normalizeTableCellSpans(as, nonStyleProps),
    },
    children
  );
};

/**
 * [📖 Docs](https://ui.docs.amplify.aws/react/components/view)
 */
export const View: ForwardRefPrimitive<BaseViewProps, 'div'> =
  primitiveWithForwardRef(ViewPrimitive);

View.displayName = 'View';
