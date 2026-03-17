import {Fragment} from 'react';
import type {ReactNode} from 'react';

import {Text} from '@sentry/scraps/text';

interface StatRowProps {
  label: ReactNode;
  value: ReactNode;
  children?: ReactNode;
}

export function StatRow({value, label, children}: StatRowProps) {
  return (
    <Fragment>
      <Text size="xl" bold align="right">
        {value}
      </Text>
      <Text size="sm" variant="muted">
        {label}
      </Text>
      <div>{children}</div>
    </Fragment>
  );
}
