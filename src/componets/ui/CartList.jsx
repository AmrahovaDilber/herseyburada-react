import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";
import CartTotal from "./CartTotal";
import { useContextApp } from "../../context/AppContext";
import Coupon from "./Coupan";

export default function CartList() {
  const { carts, fetchCartProducts } = useContextApp();
  const [productCounts, setProductCounts] = useState({});
  const [cartProducts, setCartProducts] = useState([]);
  const [overallSubtotal, setOverallSubtotal] = useState(0);
  const [text, setText] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);

  useEffect(() => {
    const fetchedProducts = fetchCartProducts();
    setCartProducts(fetchedProducts);
    const initialCounts = fetchedProducts.reduce((acc, product) => {
      acc[product.product_id] = product.quantity || 1;
      return acc;
    }, {});
    setProductCounts(initialCounts);
    calculateOverallSubtotal(fetchedProducts, initialCounts);
  }, [carts, fetchCartProducts]);

  const handleApplyCoupon = () => {
    if (text === "BURADA") {
      setIsCouponApplied(true);
      setText("");
    } else {
      alert("Invalid coupon code");
    }
  };

  const updateProductCount = (id, newCount) => {
    setProductCounts((prevCounts) => {
      const newCounts = {
        ...prevCounts,
        [id]: newCount,
      };
      calculateOverallSubtotal(cartProducts, newCounts);
      return newCounts;
    });
    setCartProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.product_id === id
          ? { ...product, quantity: newCount }
          : product
      )
    );
  };

  const calculateSubtotal = (product) => {
    const count = productCounts[product.product_id] || 1;
    const price = parseFloat(product.original_price) || 0;
    return (price * count).toFixed(2);
  };

  const calculateOverallSubtotal = (products, counts) => {
    const subtotal = products.reduce((total, product) => {
      const count = counts[product.product_id] || 1;
      const price = parseFloat(product.original_price) || 0;
      return total + price * count;
    }, 0);
    setOverallSubtotal(subtotal.toFixed(2));
  };

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
      <div>
        <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_1fr] items-center gap-4 border-b border-stone-300 pb-3 text-xs font-medium uppercase tracking-[0.15em] text-stone-600 sm:grid dark:border-stone-700 dark:text-stone-400">
          <div className="truncate">Məhsul</div>
          <div className="truncate">Qiymət</div>
          <div className="truncate">Kəmiyyət</div>
          <div className="truncate text-center">Cəmi</div>
          <div className="truncate text-center">Sil</div>
        </div>

        <div>
          {cartProducts.length > 0 &&
            cartProducts.map((product) => (
              <CartItem
                key={product.product_id}
                product={product}
                count={productCounts[product.product_id] || 1}
                setCount={(newCount) => updateProductCount(product.product_id, newCount)}
                subtotal={calculateSubtotal(product)}
              />
            ))}
          {cartProducts.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-4 border border-stone-200 px-4 py-20 text-center dark:border-stone-800">
              <i
                className="fas fa-shopping-cart text-3xl text-stone-300 dark:text-stone-600"
                aria-hidden="true"
              ></i>
              <p className="text-xl font-light text-stone-900 dark:text-white">
                Səbətiniz boşdur
              </p>
              <p className="max-w-xs text-sm text-stone-600 dark:text-stone-400">
                Hələ heç bir məhsul əlavə etməmisiniz. Məhsullara baxıb
                bəyəndiyinizi səbətə əlavə edin.
              </p>
              <Link
                to="/"
                className="btn-brand mt-2 !rounded-none text-xs uppercase tracking-[0.2em]"
              >
                Alışverişə başla
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="flex w-full flex-col gap-6 lg:sticky lg:top-28">
        <CartTotal subtotal={overallSubtotal} isCouponApplied={isCouponApplied} />
        <Coupon handleApply={handleApplyCoupon} text={text} setText={setText} />
      </div>
    </div>
  );
}
