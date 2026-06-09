import React from 'react';

const StoreInfo = ({ store }) => {
  return (
    <div className="store-info">
      <h4 className="store-name">🏪 {store.name}</h4>
      <p className="store-owner">Owner: {store.owner}</p>
      <p className="store-contact">Contact: {store.contact}</p>
    </div>
  );
};

export default StoreInfo;
