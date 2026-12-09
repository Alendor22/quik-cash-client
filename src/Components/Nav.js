import React from 'react';
import { NavLink, useHistory } from 'react-router-dom';
import { useAuth, useClerk, UserButton } from '@clerk/react';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { LinkContainer } from 'react-router-bootstrap';

const Nav = () => {
  const { isLoaded, isSignedIn } = useAuth();
  const { signOut } = useClerk();
  const history = useHistory();

  const handleLogout = async () => {
    await signOut();
    history.push('/listings');
  };

  return (
    <Navbar sticky="top" collapseOnSelect expand="lg" bg="dark" variant="dark">
      <Navbar.Brand href="/listings">Quik-Cash</Navbar.Brand>
      <NavLink to="/listings/new">Post Listing</NavLink>
      <NavDropdown title="Account" id="collapsible-nav-dropdown" active>
        {isLoaded && !isSignedIn && (
          <>
            <LinkContainer to="/login">
              <NavDropdown.Item>Sign in</NavDropdown.Item>
            </LinkContainer>
            <LinkContainer to="/signup">
              <NavDropdown.Item>Sign up</NavDropdown.Item>
            </LinkContainer>
          </>
        )}
        {isLoaded && isSignedIn && (
          <NavDropdown.Item onClick={handleLogout}>Sign out</NavDropdown.Item>
        )}
      </NavDropdown>
      {isSignedIn && <UserButton />}
    </Navbar>
  );
};

export default Nav;
