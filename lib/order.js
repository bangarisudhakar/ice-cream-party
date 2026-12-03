export const FLAVORS = [
  { id: "vanilla", name: "Classic Vanilla", description: "Smooth, creamy and timeless.", price: 30, emoji: "🍦", color: "#fff0cf" },
  { id: "chocolate", name: "Belgian Chocolate", description: "Rich cocoa with a silky finish.", price: 40, emoji: "🍫", color: "#ead4c6" },
  { id: "strawberry", name: "Strawberry Swirl", description: "Sweet berries with a little tang.", price: 35, emoji: "🍓", color: "#ffe0e5" },
  { id: "mango", name: "Alphonso Mango", description: "A sunny scoop of mango goodness.", price: 40, emoji: "🥭", color: "#ffe7bd" },
  { id: "pistachio", name: "Pistachio Dream", description: "Nutty, delicate and luxurious.", price: 45, emoji: "💚", color: "#e4eedb" },
  { id: "butterscotch", name: "Butterscotch Crunch", description: "Caramel notes and crunchy bits.", price: 35, emoji: "🍯", color: "#f5e2bf" }
];

export const TOPPINGS = [
  { id: "sprinkles", name: "Rainbow sprinkles", price: 5 },
  { id: "chocochips", name: "Choco chips", price: 8 },
  { id: "nuts", name: "Roasted nuts", price: 10 },
  { id: "sauce", name: "Chocolate sauce", price: 8 },
  { id: "wafer", name: "Waffle wafer", price: 6 }
];

export const readOrder = () => {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem("scoop-order") || "{}"); }
  catch { return {}; }
};

export const saveOrder = (data) => {
  if (typeof window === "undefined") return;
  const current = readOrder();
  localStorage.setItem("scoop-order", JSON.stringify({ ...current, ...data }));
};

export const calculateOrder = (order) => {
  const guests = Math.max(1, Number(order.guests) || 1);
  const scoops = Math.max(1, Number(order.scoopsPerGuest) || 2);
  const totalScoops = guests * scoops;
  const selected = FLAVORS.filter(f => (order.flavors || []).includes(f.id));
  const averageFlavorPrice = selected.length
    ? selected.reduce((sum, f) => sum + f.price, 0) / selected.length
    : 30;
  const toppingCost = TOPPINGS.filter(t => (order.toppings || []).includes(t.id))
    .reduce((sum, t) => sum + t.price, 0);
  const subtotal = Math.round(totalScoops * (averageFlavorPrice + toppingCost));
  const delivery = order.deliveryRequired === false ? 0 : (subtotal >= 5000 ? 0 : 150);
  return { guests, scoops, totalScoops, averageFlavorPrice, toppingCost, subtotal, delivery, total: subtotal + delivery };
};

export const money = (amount) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(amount || 0);