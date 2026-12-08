"use client";

import { useEffect, useState } from "react";
import Image from 'next/image';
import CartItem from "./cartItem";

export default function ReviewOrder(props){
    const { details, order, onPayment } = props;
    const [state, setState] = useState({});

    const onPayNow = () => {
        // Possible TODO: implement locking so customer cannot click Pay Now twice?
        // TODO: reach out to Square to post the details
        // TODO: then clear state right after the success comes through
        onPayment();
        // TODO: if failure, display error from Square & unlock button(?)
    }

    const setStateAndUpdateTotals = async (cartInput, discount) => {
        if (cartInput) {
            const payload = JSON.stringify({
                cart: cartInput,
                discountCode: discount
            });
            const response = await fetch(`/api/checkout`, {
                method: "POST",
                body: payload
            });

            const parsedResponse = response ? await response?.json() : {};
            const { cart, discountDollarAmount, discountPercent, shipping, subtotal, total } = parsedResponse;

            // TODO: check for errors before setting state

            // set the subtotal, shipping, & total states, retaining the cart state & discount
            setState({ cart, discountDollarAmount, discountPercent, shipping, subtotal, total });
        }
    }

    // re-calculate the totals on load
    useEffect(() => {
        if (order) {
            setStateAndUpdateTotals(order?.cart, order?.discountCode);
        }
    }, [order]);

    return (
        <div className="p-3">
            <div className="max-w mb-5">
                <div className="flex justify-between max-w">
                    {/* Shipping & Payment */}
                    <div className="">
                        {/* Shipping Address */}
                        <strong>Shipping Address:</strong>
                        <div>{details?.address?.name}</div>
                        <div>{details?.address?.lineOne}</div>
                        {details?.address?.lineTwo !== null && <div>{details?.address?.lineTwo}</div> }
                        <div>{`${details?.address?.city}, ${details?.address?.state} ${details?.address?.zip}`}</div>
                        <div>{details?.address?.email}</div>
                    </div>
                    <div>
                        {/* Payment method */}
                        <strong>Payment:</strong>
                        <div className="flex items-center">
                            { details?.payment?.type === 'visa' && <Image width={32} height={32} className="w-8" src="/img/svg/visa.svg" alt="visa card" /> }
                            { details?.payment?.type === 'mastercard' && <Image width={32} height={32} className="w-8" src="/img/svg/masterCard.svg" alt="mastercard" /> }
                            { details?.payment?.type === 'amex' && <Image width={32} height={32} className="w-8" src="/img/svg/amex.svg" alt="american express card" />}
                            { details?.payment?.type === 'unknown' && <Image width={512} height={512} className="w-8 pr-1" src="/img/credit-card.png" alt="credit card" /> }
                            { - details?.payment?.number.substring(details?.payment?.number.length - 4, details?.payment?.number.length) }
                        </div>
                    </div>
                </div>

                {/* Cart Details */}
                <div className="mt-7 mr-12 mb-5">
                    {order && Object.keys(order?.cart || {}).map((key) => (
                        order?.cart[key].amount > 0 
                        && <CartItem
                                key={key}
                                cartKey={key}
                                cartItem={order?.cart[key]}
                            />
                    ))}
                </div>

                {/* TOTALS */}
                <div className='flex flex-col items-end'>
                    <div><strong className="mr-3">Subtotal:</strong>${(state?.subtotal || 0).toFixed(2)}</div>
                    <div className={state?.discountDollarAmount > 0.00 ? '' : 'hidden'}><div className='text-red-500'><strong className="mr-3">Discount:</strong> - ${state?.discountDollarAmount?.toFixed(2)}</div></div>
                    <div><strong className="mr-7">Shipping:</strong>${(state?.shipping ?? 0).toFixed(2)}</div>
                    <div><strong className="mr-3">Total:</strong> ${(state?.total || 0).toFixed(2)}</div>
                </div>
            </div>

            {/*  PAY */}
            <div className='flex justify-center'>
                {/* This wil be replaced with a Square button */}
                <button className="bg-linear-to-b from-red-500 to-red-700 text-white p-5 w-100 rounded-1 shadow-lg" onClick={onPayNow}>Pay Now</button>
            </div>
        </div>
    );
}
