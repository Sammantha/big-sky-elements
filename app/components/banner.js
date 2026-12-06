'use client'

import { useEffect, useState, React } from "react";

export default function Banner() {
    const [activeSales, setActiveSales] = useState([]);

    const getActiveSales = () => {
        let sales = [];
        // const nowMountain = new Date().toLocaleString('en', {timeZone: 'America/Denver'});        
        return sales;
    };

    useEffect(() => {
        setActiveSales(getActiveSales());
    }, []);

    return (
        <>
        { activeSales.length > 0 && activeSales.map((sale) => {
            return (
                <div key={sale} className='max-w bg-yellow-400 text-center p-3 flex justify-evenly'>
                    <p>{sale}</p>
                </div>
            );
        })}
        </>
    );
}
