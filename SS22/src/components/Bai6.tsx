import Spinner from 'react-bootstrap/Spinner';

import React from 'react'

export default function bai6() {
return (
       <div className="d-flex flex-column justify-content-center align-items-center vh-100">
      <Spinner animation="border" variant="primary" />
      <Spinner animation="border" variant="secondary" className="ms-2" />
      <Spinner animation="border" variant="success" className="ms-2" />
      <Spinner animation="border" variant="danger" className="ms-2" />
    </div>
  );
}
