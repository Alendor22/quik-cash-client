import React from 'react';
import { useSelector } from 'react-redux';


const Home = () => {
  const username = useSelector(state => state.user.username);
  const text = username ? (
    <h2 className="qc-status">{username} is currently logged in</h2>
  ) : (
    <h2 className="qc-status">Currently not logged in</h2>
  );
  return <div>{text}</div>;
};

export default Home;