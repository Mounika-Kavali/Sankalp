import { Ref, forwardRef } from 'react';
import type { LinkProps } from 'react-router-dom';
import { NavLink } from 'react-router-dom';

interface RouterLinkProps extends Omit<LinkProps, 'to'> {
  href: string;
}

const RouterLink = forwardRef((props: RouterLinkProps, ref: Ref<HTMLAnchorElement> | undefined) => {
  const { href, ...other } = props;

  return (
    <NavLink
      ref={ref}
      style={({ isActive }) => ({
        color: isActive ? '#fff' : '#545e6f',
        background: isActive ? '#7600dc' : '#092455'
      })}
      to={href}
      // NavLink is a pre-built component from react-router, hence the prop spreading.
      // eslint-disable-next-line react/jsx-props-no-spreading
      {...other}
    />
  );
});

export default RouterLink;
