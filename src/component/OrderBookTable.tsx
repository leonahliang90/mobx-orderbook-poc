import React from "react";
import { observer } from "mobx-react";
import orderbook from "../store/orderBookStore";

const OrderBookTable = observer(() => {
  const orderBook = orderbook.orderBook;

  if (!orderBook || orderBook.length === 0) {
    return <div>No order book data available.</div>;
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#18181b",
          color: "#e2e8f0",
        }}
      >
        <thead>
          <tr>
            {Object.keys(orderBook[0]).map((col) => (
              <th
                key={col}
                style={{
                  borderBottom: "1px solid #334155",
                  padding: "8px",
                  textAlign: "left",
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orderBook.map((row, idx) => (
            <tr key={idx}>
              {Object.values(row).map((val, i) => (
                <td
                  key={i}
                  style={{ padding: "8px", borderBottom: "1px solid #334155" }}
                >
                  {val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export default OrderBookTable;
