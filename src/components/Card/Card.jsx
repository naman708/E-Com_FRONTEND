import React, { useContext } from 'react'; // <-- import useContext
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { CartContext } from '../../Context/Cart/CartContext.jsx';

function StoreCard({ id, title, price, img }) {
    const { add } = useContext(CartContext); // <-- fixed

    return (
        <Card id={id} style={{ width: '18rem' }}>
            <Card.Img variant="top" src={img} />
            <Card.Body>
                <Card.Title>{title}</Card.Title>
                <Card.Text>{price}</Card.Text>
                <Button variant="primary" onClick={() => add({ id, title, price, img })}>
                    Add to Cart
                </Button>
            </Card.Body>
        </Card>
    );
}

export default StoreCard;
