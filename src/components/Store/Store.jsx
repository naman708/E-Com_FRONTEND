import Badge from 'react-bootstrap/Badge';
import StoreCard from '../Card/Card.jsx';
   const productsArr = [

{
id: 1,
title: 'Colors',

price: 100,

imageUrl: 'https://prasadyash2411.github.io/ecom-website/img/Album%201.png',

},

{
    id:2,
title: 'Black and white Colors',

price: 50,

imageUrl: 'https://prasadyash2411.github.io/ecom-website/img/Album%202.png',

},

{
id:3,
title: 'Yellow and Black Colors',

price: 70,

imageUrl: 'https://prasadyash2411.github.io/ecom-website/img/Album%203.png',

},

{
id:4,
title: 'Blue Color',

price: 100,

imageUrl: 'https://prasadyash2411.github.io/ecom-website/img/Album%204.png',

}

]

function Store() {
 const productCards = productsArr.map((product) => (
    <StoreCard
      key={product.id}
      id={product.id}   
        title={product.title}
        price={product.price}
        img={product.imageUrl}
    />
  ));
  return (
   <h1>
     <Badge bg="secondary">THE MUSIC STOP</Badge>
        <div className="card-container">
            {productCards}
        </div>
    </h1>
  );
}
export default Store;