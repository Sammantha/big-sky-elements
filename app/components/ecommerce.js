"use client";

import { useState } from "react";
import Image from 'next/image';
import Cart from "./cart";
import ReviewOrder from "./reviewOrder";
import ShippingAndPayment from './shippingAndPayment';
import ThankYou from "./thankYou";

export default function Ecommerce() {
    /**
     * 0 = cart
     * 1 = shipping & payment
     * 2 = review purchase
     * 3 = thank you
     */
    const [page, setPage] = useState(0);
    const [order, setOrder] = useState({});
    const [address, setAddress] = useState({});

    const advancePage = () => {
        setPage(page + 1);
    };

    const reversePage = () => {
        setPage(page - 1);
    };

    const saveCartInfo = (cartInfo) => {
        // look at the top of cart.js for how cartInfo is structured
        setOrder(cartInfo);
        advancePage();
    };

    const saveShippingInfo = (shippingInfo) => {
        setAddress(shippingInfo);
        advancePage();
    }

    return (
        <div className="sm:m-auto">
            <div className="bg-white p-3 md:p-6">
                {/* Display cart on load */}
                <div className={page > 0 ? "hidden" : ""}>
                    <Cart onCheckout={(cartInfo) => saveCartInfo(cartInfo)}/>
                </div>

                {/* When the Checkout button is clicked, display Shipping Address & Payment */}
                <div className={page !== 1 ? "hidden" : ""}>
                    <ShippingAndPayment onReview={(shippingInfo) => saveShippingInfo(shippingInfo)}/>
                    <button className="p-3 hover:scale-200 ease-in-out" onClick={reversePage} aria-label="back">
                        <Image width={512} height={512} className="w-5" alt="back" src="/img/left-arrow.png"/>
                    </button>
                </div>
                {/* When the Review button is clicked, display a review of the order */}
                <div className={page !== 2 ? "hidden" : ""}>
                    <ReviewOrder onPayment={advancePage} order={order} details={address}/>
                    <button className="p-3 hover:scale-200 ease-in-out" onClick={reversePage} aria-label="back">
                        <Image width={512} height={512} className="w-5" alt="back" src="/img/left-arrow.png"/>
                    </button>
                </div>
                {/* When the Place Order button is clicked, display a thank you page */}
                <div className={page < 3 ? "hidden" : ""}>
                    <ThankYou/>
                </div>
            </div>
        </div>
    );
}