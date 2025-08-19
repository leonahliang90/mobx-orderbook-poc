import React, { useEffect } from "react";
import { observer } from "mobx-react-lite";
import orderbook from "../store/orderBookStore";
import OrderBookTable from "../component/OrderBookTable";
import FPSCounter from "../component/FPSCounter";

const Home = observer(() => {
  useEffect(() => {
    orderbook.initOrderbookWs();
  }, []);

  return (
    <>
      <h1>欢迎来到首页！</h1>
      <FPSCounter />
      <OrderBookTable />
    </>
  );
});

export default Home;
