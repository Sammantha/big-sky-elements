import { useState } from "react";
import Payment from "./payment";
import ShippingAddress from "./shippingAddress";

export default function ShippingAndPayment(props) {
    const { onReview } = props;

    const [shippingInfo, setShippingInfo] = useState({});
    const [shippingReady, setShippingReady] = useState(false);
    const [paymentInfo, setPaymentInfo] = useState({});
    const [paymentReady, setPaymentReady] = useState(false);

    const updateShippingInfo = (shippingInfo) => {
        setShippingInfo(shippingInfo);
        setShippingReady(!(shippingInfo.name === '' || shippingInfo.lineOne === '' || shippingInfo.city === '' || shippingInfo.state === '' || shippingInfo.zip === '' || shippingInfo.email === '' ));
    };

    const updatePaymentInfo = (paymentInfo) => {
        setPaymentInfo(paymentInfo);
        setPaymentReady(!(paymentInfo.number === '' || paymentInfo.name === '' || paymentInfo.expiry === '' || paymentInfo.cvc === ''));
    };

    const onReviewOrder = () => {
        onReview({
            payment: paymentInfo,
            address: shippingInfo
        });
    }

    return (
        <div className="">
            <div className="flex flex-col sm:flex-row">
                <div className="w-full sm:w-1/2 p-3 md:p-6">
                    <strong className="mr-3">Shipping Address</strong>
                    <div className="flex mt-3 w-full">
                        {/* SHIPPING ADDRESS */}                     
                        <ShippingAddress setShippingReady={updateShippingInfo} />
                    </div>
                </div>

                <div className="w-full sm:w-1/2 p-3 md:p-6">
                    <strong className="mr-3">Payment</strong>
                    <div className="flex mt-3 w-full">
                        {/* PAYMENT */}                     
                        <Payment setPaymentReady={updatePaymentInfo} />
                    </div>
                </div>
            </div>

            {/*  REVIEW ORDER */}
            <div className='flex justify-center mt-3'>
                <button className="bg-linear-to-b from-red-500 to-red-700 text-white p-5 w-100 shadow-lg disabled:bg-gray-400 disabled:from-gray-400 disabled:to-gray-400 disabled:shadow-none" disabled={!(shippingReady && paymentReady)} onClick={onReviewOrder}>Review Order</button>
            </div>
        </div>
    );
}