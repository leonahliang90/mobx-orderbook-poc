import { makeAutoObservable } from 'mobx';
import { generateAuthSignature } from '../util/crypto';

class Orderbook {
  count: number = 0;

  constructor() {
    makeAutoObservable(this);
  }

  initOrderbookWs() {
    let wsUrl = `wss://ws.bitmex.com/realtime`;
    const expires = Math.round(new Date().getTime() / 1000) + 60
    const signature = generateAuthSignature('GET', '/realtime', expires)
    const authParams = new URLSearchParams({
      'api-expires': expires.toString(),
      'api-signature': signature,
      'api-key': ""
    });
    wsUrl += '?' + authParams.toString();

    const wsClient = new WebSocket(wsUrl);

    wsClient.onopen = () => {
      console.log(`Connected to BitMEX WebSocket (Production)`)
      // setIsConnected(true)

      // No need for separate auth message when using URL params
      // Subscribe to feeds directly
      const subscribeMessage = {
        op: 'subscribe',
        args: ["orderBookL2:XBTUSD"]
      }

      wsClient.send(JSON.stringify(subscribeMessage))
      // console.log(`Subscribed to: ${selectedFeedsList.join(', ')}`)
    }

    wsClient.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)

        // Handle subscription confirmations
        if (data.subscribe) {
          console.log(`✓ Subscribed to: ${data.subscribe}`)
          return
        }

        // Handle info messages
        if (data.info) {
          console.log(`ℹ️ Info: ${data.info}`)
          return
        }

        // Handle errors
        if (data.error) {
          console.error(`WebSocket Error: ${data.error}`)
          console.log(`❌ Error: ${data.error}`)
          return
        }

        // Handle data messages
        if (data.table && data.action) {
          // setMessageCount(prev => prev + 1)
          // setLastUpdate(new Date().toTimeString().split(' ')[0])
          console.log(`${data.action.toUpperCase()} - ${data.table} (${data.data?.length || 0} records)`)
        }

      } catch (error: any) {
        console.log(`Failed to parse message: ${error.message}`)
      }
    }

    wsClient.onerror = () => {
      console.error('WebSocket connection error')
      console.log('WebSocket error occurred')
    }

    wsClient.onclose = (event) => {
      // setIsConnected(false)
      console.log(`WebSocket closed (Code: ${event.code})`)
      if (event.code !== 1000) {
        console.error(`Connection closed unexpectedly (Code: ${event.code})`)
      }
    }

  }

  increment() {
    this.count++;
  }

  decrement() {
    this.count--;
  }
}

const orderbook = new Orderbook();
export default orderbook;
