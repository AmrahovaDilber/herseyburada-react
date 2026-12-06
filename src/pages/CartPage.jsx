import CartList from "../componets/ui/CartList";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useContextApp } from "../context/AppContext";

export default function CartPage() {
  const [cartProducts, setCartProducts] = useState([]);
  const { fetchCartProducts, carts, setCarts, updateUserData, fetchProducts } =
    useContextApp();
  const [text, setText] = useState("");
  const [shipping, setShipping] = useState(25);

  useEffect(() => {
    setCartProducts(fetchCartProducts());
  }, [fetchCartProducts, carts]);

  const subtotal = () =>
    cartProducts.reduce(
      (acc, product) => acc + product.originalPrice * product.quantity,
      0
    );

  const total = subtotal() + shipping;

  const handleApply = () => {
    if (text.trim().toUpperCase() === "BURADA") {
      setShipping(0);
    }
  };

  const handleUpdateCart = async () => {
    setCarts([]);
    setCartProducts([]);
    await updateUserData([], []);
    fetchProducts([]);
  };

  const updateProductQuantity = (productId, newQuantity) => {
    setCartProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.product_id === productId
          ? { ...product, quantity: newQuantity }
          : product
      )
    );
  };

  return (
    <main className="mx-auto max-w-7xl pt-8">
      <nav
        aria-label="Naviqasiya yolu"
        className="mb-6 flex items-center text-sm text-stone-600 dark:text-stone-400"
      >
        <Link
          to="/"
          className="underline-offset-4 transition-colors duration-200 hover:text-stone-950 hover:underline dark:hover:text-white"
        >
          Ana Səhifə
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <span
          aria-current="page"
          className="text-stone-900 dark:text-white"
        >
          Səbət
        </span>
      </nav>

      <div className="mb-10 flex items-baseline gap-3">
        <h1 className="text-3xl font-light tracking-tight text-stone-900 md:text-4xl dark:text-white">
          Səbətim
        </h1>
        <span className="text-sm text-stone-600 dark:text-stone-400">
          ({cartProducts.length})
        </span>
      </div>

      <div className="mb-20">
        <CartList
          total={total}
          handleApply={handleApply}
          products={cartProducts}
          setText={setText}
          updateProductQuantity={updateProductQuantity}
        />

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-stone-200 pt-6 sm:flex-row sm:items-center dark:border-stone-800">
          <Link
            to="/"
            className="text-sm font-medium text-stone-900 underline underline-offset-4 transition-colors duration-200 hover:text-[#C2530A] dark:text-white dark:hover:text-[#FF9130]"
          >
            ← Alışverişə qayıt
          </Link>
          <button
            onClick={handleUpdateCart}
            className="w-fit text-sm font-medium text-red-700 underline underline-offset-4 transition-colors duration-200 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
          >
            Səbəti sıfırla
          </button>
        </div>
      </div>
    </main>
  );
}
