import { makeAutoObservable } from "mobx";
import { generateAuthSignature } from "../util/crypto";

interface OrderBookEntry {
  id: number;
  side: "Buy" | "Sell";
  price: number;
  size: number;
}

class Orderbook {
  orderBook: OrderBookEntry[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  initOrderbookWs() {
    let wsUrl = `wss://ws.bitmex.com/realtime`;
    const expires = Math.round(new Date().getTime() / 1000) + 60;
    const signature = generateAuthSignature("GET", "/realtime", expires);
    const authParams = new URLSearchParams({
      "api-expires": expires.toString(),
      "api-signature": signature,
      "api-key": "",
    });
    wsUrl += "?" + authParams.toString();

    const wsClient = new WebSocket(wsUrl);

    wsClient.onopen = () => {
      console.log(`Connected to BitMEX WebSocket (Production)`);
      const subscribeMessage = {
        op: "subscribe",
        args: ["orderBookL2:XBTUSD"],
      };
      wsClient.send(JSON.stringify(subscribeMessage));
    };

    wsClient.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        // Handle subscription confirmations
        if (data.subscribe) {
          console.log(`✓ Subscribed to: ${data.subscribe}`);
          return;
        }

        // Handle order book data
        if (data.table === "orderBookL2" && Array.isArray(data.data)) {
          // Filter and map to our store format
          const filtered = data.data.map((entry: any) => ({
            id: entry.id,
            side: entry.side,
            price: entry.price,
            size: entry.size,
          }));
          this.setOrderBook(filtered);
        }
      } catch (error: any) {
        console.log(`Failed to parse message: ${error.message}`);
      }
    };

    wsClient.onerror = () => {
      console.error("WebSocket connection error");
      console.log("WebSocket error occurred");
    };

    wsClient.onclose = (event) => {
      console.log(`WebSocket closed (Code: ${event.code})`);
      if (event.code !== 1000) {
        console.error(`Connection closed unexpectedly (Code: ${event.code})`);
      }
    };
  }

  setOrderBook(data: OrderBookEntry[]) {
    this.orderBook = data;
  }

  clearOrderBook() {
    this.orderBook = [];
  }
}

const orderBookStore = new Orderbook();
export default orderBookStore;
