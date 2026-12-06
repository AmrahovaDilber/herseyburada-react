import { useParams } from "react-router-dom";
import { useContextApp } from "../../context/AppContext";
import ProductItem from '../ui/ProductItem'
export default function SubCategories() {
  const { slug } = useParams();
  const { allData } = useContextApp();

  const category = allData.kateqoriyalar.find((category) =>
    category.subkateqoriyalar.some((sub) => sub.subkateqoriya_adı === slug)
  );

  const subcategory = category?.subkateqoriyalar.find(
    (sub) => sub.subkateqoriya_adı === slug
  );

  const products = subcategory ? subcategory.mehsullar : [];

  return (
    <div className="products grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6">
      {products.length > 0 ? (
        products.map((product,index) => (
        <ProductItem key={index} product={product}></ProductItem>
        ))
      ) : (
        <p className="col-span-full border border-stone-200 py-20 text-center text-base text-stone-600 dark:border-stone-800 dark:text-stone-300">
          Bu kateqoriya üçün məhsul yoxdur.
        </p>
      )}
    </div>
  );
}
