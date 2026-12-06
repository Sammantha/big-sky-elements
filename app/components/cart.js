"use client";

import { useEffect, useState } from 'react';
import CartItem from './cartItem';
import DiscountCode from './discountCode';

const DEFAULT_CART = {
    e50:{
        id: "e50",
        name: "Element Fire Extinguisher E50",
        price: +process.env.NEXT_PUBLIC_E50_PRICE ?? 0.00,
        photoLocation: "/img/E50_logo.png",
        amount: 1
    },
    e100: {
        id: "e100",
        name: "Element Fire Extinguisher E100",
        price: +process.env.NEXT_PUBLIC_E100_PRICE ?? 0.00,
        photoLocation: "/img/E100_logo.png",
        amount: 0
    }
};
const DEFAULT_DISCOUNT = +process.env.NEXT_PUBLIC_DEFAULT_DISCOUNT ?? 0.00;
const DEFAULT_SHIPPING = +process.env.NEXT_PUBLIC_SHIPPING_COST ?? 0.00;
const DEFAULT_STATE = {
    cart: DEFAULT_CART,
    shipping: DEFAULT_SHIPPING,
    subtotal: 0,
    discountPercent: DEFAULT_DISCOUNT,
    discountDollarAmount: 0,
    total: 0
};

export default function Cart(props) {
    const { onCheckout } = props;
    const [state, setState] = useState(DEFAULT_STATE);
    const [discountCode, setDiscountCode] = useState('');

    // load the existing cart from the local storage on component load
    useEffect(() => {
        let cart = localStorage.getItem("cart");
        if (cart) {
            const parsed = JSON.parse(cart);
            // only override the default cart if the localStorage has a value
            setStateAndUpdateTotals(parsed.length > 0 ? cart : DEFAULT_CART);
        } else {
            setState(DEFAULT_STATE);
        }
    }, []);

    const setStateAndUpdateTotals = async (cartInput, discount = discountCode) => {
        // const { cart, discountDollarAmount, discountPercent, shipping, subtotal, total }
        const payload = JSON.stringify({
            cart: cartInput,
            discountCode: discount
        });
        const response = await fetch(`/api/checkout`, {
            method: "POST",
            body: payload
        });
        const { cart, discountDollarAmount, discountPercent, shipping, subtotal, total } = response ? await response?.json() : {};

        // TODO: check for errors before setting state

        // set the subtotal, shipping, & total states, retaining the cart state & discount
        setState({ cart, discountDollarAmount, discountPercent, shipping, subtotal, total });
    }

    // appends the item using the item ID as key for the cart object
    const addToCart = cartItem => {
        let cart = state.cart;
        // checks the cart object to see if an item with that key exists
        if (cart[cartItem.id]) {
            // If it does, it increases/decreases the amount
            const amountToAdd = +cartItem.amount;
            const potentialAmount = amountToAdd + cart[cartItem.id].amount;
            // disallow amounts over 25?
            // if (potentialAmount > 25) {
            //     console.log('For bulk orders of over 25, please email the seller directly.');
            // } else 
            // disallow negative numbers
            if (potentialAmount < 0) {
                cart[cartItem.id].amount = 0;
            } else if (potentialAmount >= 0 || potentialAmount <= 25) {
                cart[cartItem.id].amount += amountToAdd;
            }
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        // setState({ cart, subtotal });
        setStateAndUpdateTotals(cart);
    };

    // overwrites the desired amount of the item using the item ID as key for the cart object
    const overwriteAmount = cartItem => {
        let cart = state.cart;
        // checks the cart object to see if an item with that key exists
        if (cart[cartItem.id]) {
            // If it does, it overwrites the amount
            const potentialAmount = +cartItem.amount;
            // disallow amounts over 25?
            // if (potentialAmount > 25) {
            //     console.log('For bulk orders of over 25, please email the seller directly.');
            // } else 
            // disallow negative numbers
            if (potentialAmount < 0) {
                cart[cartItem.id].amount = 0;
            } else if (potentialAmount >= 0 || potentialAmount <= 25) {
                cart[cartItem.id].amount += +cartItem.amount;
            }
            cart[cartItem.id].amount = potentialAmount;
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        // setState({ cart, subtotal });
        setStateAndUpdateTotals(cart);
    };

    // change the discount, or reset it to the default discount if the discount is unusual
    const changeDiscount = (event) => {
        setDiscountCode(event.discountCode);
        setStateAndUpdateTotals(state.cart, event.discountCode);
    }

    const checkout = () => {
        // pass along all cart details so email can be sent and review order page is accurate
        const payload = state;
        payload.discountCode = discountCode;
        onCheckout(payload);
    }

    return (
        <div className="">
            {Object.keys(state.cart || {}).length
                ? ( <>
                {/*  CART ITEMS */}
                {Object.keys(state.cart || {}).map(key => (
                    <div className="flex justify-between" key={key}>                                
                        <div className='md:pr-20'>
                            <CartItem
                                cartKey={key}
                                cartItem={state.cart[key]}
                                addToCart={addToCart}
                                overwriteAmount={overwriteAmount}
                            />
                        </div>
                        <div className="flex items-start justify-start my-3 lg:m-3">
                            <p>${Math.abs((state.cart[key].amount) * state.cart[key].price).toFixed(2)}</p>
                        </div>
                    </div>
                    ))}

                    {/* DISCOUNT INPUT */}
                    <DiscountCode changeDiscount={(e) => changeDiscount(e)}/>

                    {/* TOTALS */}
                    <div className='flex flex-col items-end p-3 lg:p-5'>
                        <div>
                            <span className="mr-3"><b>Subtotal:</b></span><span>${(state.subtotal || 0).toFixed(2)}</span>
                        </div>
                        <div className={state?.discountDollarAmount > 0.00 ? 'block' : 'hidden'}>
                            <div className='text-red-500'>
                                <span className="mr-3"><b>Discount:</b></span><span> - ${(state?.discountDollarAmount ?? 0.00).toFixed(2)}</span>
                            </div>
                        </div>
                        <div>
                            <span className="mr-7"><b>Shipping: </b></span><span>{(state.shipping ?? 0) === 0 ? 'FREE' : `$${(state.shipping).toFixed(2)}`}</span>
                        </div>
                        <div>
                            <span className="mr-3"><b>Total: </b></span><span>${(state.total || 0).toFixed(2)}</span>
                        </div>
                    </div>

                    {/*  CHECKOUT */}
                    <div className='flex justify-center mt-3'>
                        <button className="bg-linear-to-b from-red-500 to-red-700 text-white p-5 w-100 rounded-1 shadow-lg mb-5" onClick={checkout}><p>Checkout</p></button>
                    </div>
                </>) : (<>
                    {/* when the cart is empty */}
                    <p>Nothing in the cart!</p>
                </>
            )}
        </div>
    );
};
