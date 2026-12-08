"use client";

import React from "react";
import Image from 'next/image';
import './cartItem.css';

const CartItem = props => {
  const { cartItem } = props;
  const displayModifierButtons = !!props.addToCart;
  const disableCountInput = !(!!props.overwriteAmount);

  const onAmountChange = (event) => {
    const amountDesired = event.target.value;
    props.overwriteAmount({
      ...cartItem,
      amount: amountDesired
    });
  };

  const onAmountIncrease = (event) => {
    event.preventDefault();
    props.addToCart({
      ...cartItem,
      amount: 1
    });
  };

  const onAmountDecrease = (event) => {
    event.preventDefault();
    props.addToCart({
      ...cartItem,
      amount: -1
    });
  };

  const { name, price, photoLocation, amount } = cartItem;
  return (
    <div className="cartItem my-3 mb-5 pr-3">
      <div className="flex flex-row">
        <Image width={150} height={100} className="lg:p-2 mr-2 mt-auto mb-auto w-27 md:w-35 lg:w-40 h-full" src={photoLocation} alt={name}/>
        <div className="flex flex-col justify-between">
          <p><b>{name}</b></p>
          <div id="adjust-cart-count" className="flex items-center">
            {/* Increase/Decrease Buttons & Count display */}
            <div id="quantityControl" className="flex bg-gray-200 rounded-xl mr-3">
              {/* If props.addToCart is not provided, do not display - button */}
              { displayModifierButtons && <button className="m-1.5 ml-3 mr-3" onClick={onAmountDecrease} aria-label="decrease quantity"><p>-</p></button> }
              {/* If props.overwriteAmount is not provided, disable the input */}
              <input name="quantity" className="w-10 text-center" disabled={disableCountInput} value={amount} onChange={onAmountChange} type="number" aria-label="quantity"/>
              {/* If props.addToCart is not provided, do not display + button */}
              { displayModifierButtons && <button className="m-1.5 ml-3 mr-3" onClick={onAmountIncrease} aria-label="increase quantity"><p>+</p></button> }
            </div>
            {/* <span>${price}</span> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;