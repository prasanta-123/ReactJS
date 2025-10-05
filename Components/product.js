
const Product=(props)=>{
    return(
        <div>
            <h1>{props.title}</h1>
            <p> price:- {props.price}</p>
            <h5>brand:-{props.brand}</h5>
            {props.children}
         
        </div>
    );
}
export default Product;