import products from "./products";

const challenges = [
  {
    id: 1,
    title: "Budget Build 💸",
    description: "Select the best tech within a $200 budget and 4kg limit.",
    budget: 200,
    weightLimit: 4,
    items: [products[0], products[1], products[2], products[3]], // subset from main product list
  },
  {
    id: 2,
    title: "Heavyweight Deal ⚖️",
    description: "Only 3kg weight allowed, but unlimited money!",
    budget: 1000,
    weightLimit: 3,
    items: [products[1], products[2], products[4]],
  },
];

export default challenges;
