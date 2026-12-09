import React, { Component } from 'react';
import { connect } from 'react-redux';
import { fetchBuyListing } from '../redux/actions';
import { withRouter } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import { useAuth } from '@clerk/react';


class BuyListing extends Component {

  
    handleBuyClick = async (e) => {
      e.preventDefault()
      const token = await this.props.getToken();
      if (!token) {
        this.props.history.push('/login');
        return;
      }
      this.props.fetchBuyListing(this.props.listing.id, this.props.buyer_id, this.props.listing.seller_id, this.props.history, token)
    }

      render() {
        return (
              <>
                <Button variant="primary" type="submit" onClick={this.handleBuyClick}>Buy-Listing</Button>
              </>
        )
      }

}

const mapStateToProps = (state) => {
  return {
    buyer_id: state.user.id,
    listings: state.listings 
  };
};

const BuyListingWithAuth = (props) => {
  const { getToken } = useAuth();
  return <BuyListing {...props} getToken={getToken} />;
};

export default withRouter(connect(mapStateToProps, { fetchBuyListing })(BuyListingWithAuth))
