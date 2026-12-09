import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Jumbotron from 'react-bootstrap/Jumbotron';
import React, { Component, useEffect } from 'react';
import Routes from './Routes';
import Nav from './Components/Nav';
import { loadListingsIndex } from './redux/actions';
import { connect } from 'react-redux';
import { useAuth } from '@clerk/react';
import { useDispatch } from 'react-redux';
import userActions, { clearUserAction } from './redux/actions';
import Pages from './Pages';
import { withRouter } from 'react-router-dom';
import './index.css';

const ClerkSessionSync = () => {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const dispatch = useDispatch();

  useEffect(() => {
    let cancelled = false;
    const syncSession = async () => {
      if (!isLoaded) return;
      if (!isSignedIn) {
        dispatch(clearUserAction());
        return;
      }
      try {
        const token = await getToken();
        if (!cancelled && token) dispatch(userActions.persistUser(token));
      } catch (error) {
        console.error('Unable to load the signed-in QuikCash profile.', error);
      }
    };
    syncSession();
    return () => { cancelled = true; };
  }, [dispatch, getToken, isLoaded, isSignedIn]);
  return null;
};



class App extends Component {

  componentDidMount () {
    this.props.loadListingsIndex();
  }
  
  render() {
  return (
    <>
      <Container className="p-3">
        <ClerkSessionSync />
        <Nav />
        <Jumbotron>
          <h1 className="qc-title">QuikCash - A Listing and Buying Site</h1>
            <h6>Created by: Adeja</h6>
              <Pages.Home />
            <Routes />
        </Jumbotron>    
      </Container>
    </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    user: state.user
  }
}

export default withRouter(connect(mapStateToProps, { loadListingsIndex })(App));
