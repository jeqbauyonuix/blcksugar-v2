export const filters = ["Drinks", "Food", "Pastries"] as const;
export type Category = (typeof filters)[number];

export const menu = {
  Drinks: [
    {
      name: "Coffee",
      image: "coffee",
      alt: "Latte with heart-shaped latte art in a ceramic cup",
    },
    {
      name: "Milk Tea",
      image: "milk-tea",
      alt: "Iced milk tea with black tapioca pearls",
    },
    {
      name: "Frappe",
      image: "frappe",
      alt: "Chocolate frappe topped with whipped cream and chocolate drizzle",
    },
    {
      name: "Matcha",
      image: "matcha",
      alt: "Green matcha latte with a white tulip pattern",
    },
  ],
  Food: [
    {
      name: "Sandwich",
      image: "sandwich",
      alt: "Grilled sandwich with lettuce and tomato",
    },
    {
      name: "Salad",
      image: "salad",
      alt: "Fresh garden salad with greens and cherry tomatoes",
    },
    {
      name: "Pasta",
      image: "pasta",
      alt: "Creamy ribbon pasta with herbs on a ceramic plate",
    },
    {
      name: "Rice Meals",
      image: "rice-meals",
      alt: "Glazed meat served with rice and a sunny-side-up egg",
    },
  ],
};
