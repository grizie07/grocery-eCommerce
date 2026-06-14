export const detectIntent = (message) => {
  const text = message.toLowerCase();

  if (text.includes("order")) {
    return "ORDER";
  }

  if (text.includes("delivery")) {
    return "DELIVERY";
  }

  if (text.includes("cart")) {
    return "CART";
  }

  if (text.includes("reorder")) {
    return "REORDER";
  }

  return "AI_FALLBACK";
};
