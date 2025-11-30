

export const addToCart =(item)=>({
    type:"ADD",
    payload:item
});

export const remove =(id)=>({
    type:"REMOVE",
    payload:id
});

export const clear =()=>({
    type:"CLEAR",
});