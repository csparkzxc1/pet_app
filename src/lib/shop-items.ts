import type { ShopItem } from "@/types";

export const shopItems: ShopItem[] = [
  {
    id: "hoodie",
    name: "후드티",
    type: "outfit",
    price: 100,
    asset: "character/outfits/hoodie.svg",
  },
  {
    id: "raincoat",
    name: "우비",
    type: "outfit",
    price: 200,
    asset: "character/outfits/raincoat.svg",
  },
  {
    id: "hanbok",
    name: "한복",
    type: "outfit",
    price: 500,
    asset: "character/outfits/hanbok.svg",
  },
  {
    id: "pajama",
    name: "잠옷",
    type: "outfit",
    price: 150,
    asset: "character/outfits/pajama.svg",
  },
  {
    id: "beanie",
    name: "비니",
    type: "hat",
    price: 50,
    asset: "character/hats/beanie.svg",
  },
  {
    id: "huntingcap",
    name: "헌팅캡",
    type: "hat",
    price: 80,
    asset: "character/hats/huntingcap.svg",
  },
  {
    id: "headband",
    name: "머리띠",
    type: "hat",
    price: 60,
    asset: "character/hats/headband.svg",
  },
  {
    id: "seasonal",
    name: "시즌 모자",
    type: "hat",
    price: 300,
    asset: "character/hats/seasonal.svg",
  },
];
