export const mockProducts = [
  {
    id: 1,
    name: "Classic Chocolate Fudge Cake",
    description: "Rich, dense chocolate layers with silky fudge frosting.",
    category: "Cakes",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1000&auto=format&fit=crop",
    price: 45
  },
  {
    id: 2,
    name: "Rainbow Vanilla Cupcake",
    description: "Soft vanilla base topped with colorful buttercream.",
    category: "Cupcakes",
    image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?q=80&w=1000&auto=format&fit=crop",
    price: 4
  },
  {
    id: 3,
    name: "Caramel Sea Salt Truffles",
    description: "Hand-rolled dark chocolate truffles with a caramel center.",
    category: "Chocolates",
    image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?q=80&w=1000&auto=format&fit=crop",
    price: 15
  },
  {
    id: 4,
    name: "Red Velvet Dream",
    description: "Classic red velvet with cream cheese frosting.",
    category: "Cakes",
    image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=1000&auto=format&fit=crop",
    price: 50
  },
  {
    id: 5,
    name: "Matcha Cream Cupcake",
    description: "Earthy matcha blended with sweet white chocolate cream.",
    category: "Cupcakes",
    image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?q=80&w=1000&auto=format&fit=crop",
    price: 5
  },
  {
    id: 6,
    name: "Assorted Pralines Box",
    description: "A luxury selection of nutty and fruity chocolate pralines.",
    category: "Chocolates",
    image: "https://images.unsplash.com/photo-1621318164984-b054238e5c85?q=80&w=1000&auto=format&fit=crop",
    price: 25
  }
];

export const WA_NUMBER = "916376240115";

export function generateWALink(productName) {
  const message = `Hi Yummy Bites! I am interested in the ${productName}. Could you please share more details?`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}