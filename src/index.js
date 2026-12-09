import React from 'react';
import thunk from 'redux-thunk'
import { Provider } from 'react-redux'
import { createStore, applyMiddleware, compose } from 'redux'
import rootReducer from './redux/rootReducer.js'
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import * as serviceWorker from './serviceWorker';
import {BrowserRouter as Router} from 'react-router-dom';
import { ClerkProvider } from '@clerk/react';

const clerkPublishableKey = process.env.REACT_APP_CLERK_PUBLISHABLE_KEY || '';


const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const store = createStore(rootReducer, composeEnhancers(
  applyMiddleware(thunk)
));

const root = document.getElementById('root');

ReactDOM.render(
  clerkPublishableKey ? (
    <ClerkProvider publishableKey={clerkPublishableKey}>
      <Provider store={store}>
        <Router>
          <App />
        </Router>
      </Provider>
    </ClerkProvider>
  ) : (
    <div className="container p-4">
      <h1>QuikCash sign-in is being configured</h1>
      <p>Set the Clerk publishable key for this deployment, then reload.</p>
    </div>
  ),
  root
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
