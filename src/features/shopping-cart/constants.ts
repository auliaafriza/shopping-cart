import type { Product } from "./types";

export const PRODUCTS: Product[] = [
  { id: 1, name: "無線藍牙耳機", price: 2999, image: "earphones" },
  { id: 2, name: "智慧手錶", price: 8999, image: "smartwatch" },
  { id: 3, name: "便攜式充電器", price: 1299, image: "powerbank" },
  { id: 4, name: "無線滑鼠", price: 899, image: "mouse" },
  { id: 5, name: "機械鍵盤", price: 3999, image: "keyboard" },
  { id: 6, name: "網路攝影機", price: 2199, image: "webcam" },
  { id: 7, name: "USB隨身碟", price: 599, image: "usb" },
  { id: 8, name: "桌面擴音器", price: 1599, image: "speaker" },
];

export const PRODUCT_ICONS: Record<string, string> = {
  earphones: "🎧",
  smartwatch: "⌚",
  powerbank: "🔋",
  mouse: "🖱️",
  keyboard: "⌨️",
  webcam: "📷",
  usb: "💾",
  speaker: "🔊",
};
