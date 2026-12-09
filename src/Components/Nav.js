import React from 'react';
import { useHistory } from 'react-router-dom';
import { useAuth, useClerk, UserButton } from '@clerk/react';
import Navbar from 'react-bootstrap/Navbar';
import BsNav from 'react-bootstrap/Nav';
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
    <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark" className="qc-navbar">
      <LinkContainer to="/listings">
        <Navbar.Brand>Quik-Cash</Navbar.Brand>
      </LinkContainer>
      <Navbar.Toggle aria-controls="qc-navbar-nav" />
      <Navbar.Collapse id="qc-navbar-nav">
        <BsNav className="mr-auto">
          <LinkContainer to="/listings">
            <BsNav.Link>Listings</BsNav.Link>
          </LinkContainer>
          <LinkContainer to="/listings/new">
            <BsNav.Link>Post Listing</BsNav.Link>
          </LinkContainer>
        </BsNav>
        <BsNav className="align-items-lg-center">
          {!isLoaded && <span className="navbar-text">Loading account…</span>}
          {isLoaded && !isSignedIn && (
            <NavDropdown title="Account" id="qc-account-dropdown" alignRight>
              <LinkContainer to="/login">
                <NavDropdown.Item>Sign in</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/signup">
                <NavDropdown.Item>Sign up</NavDropdown.Item>
              </LinkContainer>
            </NavDropdown>
          )}
          {isLoaded && isSignedIn && (
            <>
              <BsNav.Link as="button" type="button" className="btn btn-link text-left" onClick={handleLogout}>
                Sign out
              </BsNav.Link>
              <div className="qc-user-button">
                <UserButton />
              </div>
            </>
          )}
        </BsNav>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default Nav;
