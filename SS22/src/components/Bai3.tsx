import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


export default function Bai3() {
  return (
    <div>
         <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://thichtrangtri.com/wp-content/uploads/2025/05/anh-meo-gian-cute-3.jpg" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
      
    </div>
  )
}
