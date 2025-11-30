import { useContext } from "react";
import { CartContext } from "../../Context/Cart/CartContext";
import { use } from "react";

function CartItem() {
    const{items}=useContext(CartContext);
   
const cartItems = items.map((item) => (
    <li>
     <div>
        <h4>{item.title}</h4>
        <p>₹{item.price}</p>
        <p>quantity : 0</p>
        <span>
            <button>+</button>
            <button>-</button>
        </span>
        
      </div>
    </li>
  ));
    return (
        <div>
            <h3>Cart Item</h3>
            <ul>{cartItems}</ul>
            <button>Buy</button>
        </div>
    );
}       
export default CartItem;

    