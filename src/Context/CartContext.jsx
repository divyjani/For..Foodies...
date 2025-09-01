import {  useEffect, useState } from "react";
import { CartContext } from "./CartContext";

export const CartProvider=({children})=>{

    // const [cart,setCart]=useState([]);


     const [cart, setCart] = useState(() => {
    // Initialize from localStorage if available
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  });

    //  useEffect(()=>{
    //     const newitem = localStorage.getItem("cart");
    //     if (newitem && newitem !== "undefined") {
    //       try {
    //         const parsed = JSON.parse(newitem);
    //         setCart(Array.isArray(parsed) ? parsed : []);
    //       } catch {
    //         setCart([]);
    //       }
    //     } else {
    //       setCart([]);
    //     }
    //   },[])

     useEffect(()=>{
      localStorage.setItem("cart",JSON.stringify(cart));
     },[cart])

    const addToCart=(product)=>{
        console.log('Product added to cart',product);
        setCart((prev)=>{
           const existing=prev.find((item)=>item.id === product.id);
           console.log(existing);
            if(existing){
                console.log("Item already exists in cart, increasing quantity");
            return prev.map((item)=>item.id===product.id?{...item,quantity:item.quantity+1}:item);

            }
            else{
                console.log("New item added to cart");
                console.log([...prev,{...product,quantity:1}]);
                return [...prev,{...product,quantity:1}]
            }
             
        })
    }
    const DeleteItems=(id)=>{
        console.log(" Items deleted",id)
      setCart((prev)=>{
          const existing=prev.find((item)=>item.id === id);
          console.log(existing);
        if(existing){
          if(existing.quantity>1){
        let newa=prev.map((item)=>item.id===id?{...item,quantity:item.quantity-1}:item);
          console.log("Item quantity decreased",newa);
          return newa;
          }
        
        else{
            let newb= prev.filter((item)=>item.id !== id);
            console.log("Item removed from cart",newb);
            return newb;
        }
    }
      })
    }

    return(
<CartContext.Provider value={{addToCart,cart,DeleteItems}}>
{children}
</CartContext.Provider>
);
}

