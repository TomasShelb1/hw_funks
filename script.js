const products = [
  {
    name: "Laptop",
    category: "Electronics",
    price: 1200,
    quantity: 5,
    rating: 4.8,
  },
  {
    name: "Headphones",
    category: "Electronics",
    price: 150,
    quantity: 12,
    rating: 4.5,
  },
  {
    name: "Office Chair",
    category: "Furniture",
    price: 250,
    quantity: 8,
    rating: 4.2,
  },
  {
    name: "Desk Lamp",
    category: "Furniture",
    price: 45,
    quantity: 20,
    rating: 4.6,
  },
  {
    name: "Keyboard",
    category: "Accessories",
    price: 80,
    quantity: 15,
    rating: 4.7,
  },
];

function getProductNames(products) {
  return products.map((product) => product.name);
}

function filterByCategory(products, category) {
  return products.filter((product) => product.category === category);
}

function sortByPrice(products) {
  return [...products].sort((a, b) => a.price - b.price);
}

function calculateTotalValue(products) {
  return products.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );
}

function applyDiscount(products, discountPercent) {
  return products.map((product) => ({
    ...product,
    price: product.price * (1 - discountPercent / 100),
  }));
}

function getTopRatedProduct(products) {
  return products.reduce((topProduct, product) =>
    product.rating > topProduct.rating ? product : topProduct,
  );
}

console.log(getProductNames(products));
console.log(filterByCategory(products, "Electronics"));
console.log(sortByPrice(products));
console.log(calculateTotalValue(products));
console.log(applyDiscount(products, 10));
console.log(getTopRatedProduct(products));
console.log(products);

//Additional 1
function calculateItemTotal(price, quantity, discountPercent = 0) {
  return price * quantity * (1 - discountPercent / 100);
}

function partial(fn, ...fixedArgs) {
  return function (...remainingArgs) {
    const args = [];
    let remainingIndex = 0;

    for (let i = 0; i < fixedArgs.length; i++) {
      if (fixedArgs[i] === undefined && remainingIndex < remainingArgs.length) {
        args.push(remainingArgs[remainingIndex]);
        remainingIndex++;
      } else {
        args.push(fixedArgs[i]);
      }
    }

    while (remainingIndex < remainingArgs.length) {
      args.push(remainingArgs[remainingIndex]);
      remainingIndex++;
    }

    return fn(...args);
  };
}

const totalWithDiscount10 = partial(calculateItemTotal, undefined, undefined, 10);
const totalWithDiscount20 = partial(calculateItemTotal, undefined, undefined, 20);
const totalForFixedQuantity = partial(calculateItemTotal, undefined, 3, undefined);

console.log(totalWithDiscount10(products[0].price, products[0].quantity));
console.log(totalWithDiscount20(products[1].price, products[1].quantity));
console.log(totalForFixedQuantity(products[4].price, 15));

//Additional 2
function calculateHeroStats(level, strength, agility, intelligence) {
  let result = 0;
  for (let i = 0; i < 1000000; i++) {
    result += (level * strength + agility * intelligence) % 7;
  }

  return {
    health: level * 100 + strength * 15,
    attack: strength * 3 + agility * 2 + intelligence,
    defense: agility * 2 + strength,
    mana: level * 50 + intelligence * 20,
    workChecksum: result,
  };
}

function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }

    const value = fn(...args);
    cache.set(key, value);
    return value;
  };
}

const memoizedHeroStats = memoize(calculateHeroStats);

console.log(memoizedHeroStats(10, 25, 18, 12));
console.log(memoizedHeroStats(10, 25, 18, 12));