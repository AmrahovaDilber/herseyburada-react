import { Link } from "react-router-dom";
import { useContextApp } from "../../context/AppContext";
import ProductList from "./ProductList";
import TitleSubtitle from "./TitleSubtitle";

export default function ExploreProducts() {
  const { products } = useContextApp();
  const slicedArr=products.slice(0,15)
  return (
    <div>
      <TitleSubtitle subtitle="Məhsullarımız" title="Məhsullarımızı kəşf et">
      </TitleSubtitle>
      <ProductList products={slicedArr} />
      <Link to={`products/Qadın`}>
      <div className="mx-auto w-[234px] my-[60px]">
        <button className="btn-brand h-[56px] w-[234px] text-[16px]">
          Hamısını göstər
        </button>
      </div></Link>
    </div>
  );
}
