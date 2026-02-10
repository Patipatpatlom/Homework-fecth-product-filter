import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const categories = ["all", ...new Set(products.map(p => p.category))];

  
  const filteredProducts =
    filter === "all"
      ? products
      : products.filter(p => p.category === filter);

  return (
    <div className="flex flex-col gap-4 p-4">
      <h1 className="text-4xl">Products Fetch & Filter</h1>
      <hr />

      <h1 className="text-xl">
        Current Category : {filter} , Amount : {filteredProducts.length}
      </h1>

    
      <div className="flex gap-2 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1 rounded 
              ${filter === cat ? "bg-black text-white" : "bg-gray-200"}`}
          >
            {cat}
          </button>
        ))}
      </div>

    
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filteredProducts.map(p => (
          <div
            key={p.id}
            className="shadow max-w-75 text-center mx-auto flex flex-col gap-2 p-3"
          >
            <img src={p.image} className="w-full h-50 object-contain" />
            <h1 className="text-2xl line-clamp-2">{p.title}</h1>
            <p className="text-gray-400 text-xl">${p.price}</p>
            <p className="line-clamp-2">{p.description}</p>
            <button className="p-3 bg-black text-white cursor-pointer w-full text-[18px]">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
