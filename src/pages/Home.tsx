import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import orderbook from '../store/orderbook';

const Home = observer(() => {

    useEffect(() => {
        orderbook.initOrderbookWs();
    }, []);

    return (
        <>
            <h1>欢迎来到首页！</h1>
            <button onClick={() => orderbook.increment()}>增加</button>
            <button onClick={() => orderbook.decrement()}>减少</button>
        </>
    );
});

export default Home;