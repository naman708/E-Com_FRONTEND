import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function StoreCard({ id, title, price, img }) {
  return (
    <Card id={id} style={{ width: '18rem' }}>
      <Card.Img variant="top" src={img} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{price}</Card.Text>
        <Button variant="primary">Add to Cart</Button>
      </Card.Body>
    </Card>
  );
}

export default StoreCard;
