import { Link, useParams } from "react-router-dom";
import { useContextApp } from "../../context/AppContext";
import { useEffect, useState } from "react";
import ProductItem from "./ProductItem";

export default function Products() {
  const { slug, subcategorySlug } = useParams();
  const {
    allData,
    query,
    selectedCategories,
    selectedColors,
    maxPrice,
    selectedSizes,
    handleFilterCategory,
  } = useContextApp();

  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    let products = [];

    
    if (selectedCategories.length > 0) {
      products = handleFilterCategory();
    } else if (slug && !subcategorySlug) {
      const category = allData.kateqoriyalar.find(
        (item) => item.kateqoriya_adı === slug
      );
      products = category
        ? category.subkateqoriyalar.flatMap((subcat) => subcat.məhsullar)
        : [];
    } else if (subcategorySlug) {
      products = allData.kateqoriyalar.flatMap((item) =>
        item.subkateqoriyalar.flatMap((subcat) =>
          subcat.subkateqoriya_adı === subcategorySlug ? subcat.məhsullar : []
        )
      );
    } else {
      products = allData.kateqoriyalar.flatMap((category) =>
        category.subkateqoriyalar.flatMap(
          (subcategory) => subcategory.məhsullar
        )
      );
    }


    if (query) {
      products = products.filter((product) =>
        product.product_name.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Reng filteri
    if (selectedColors.length > 0) {
      products = products.filter((product) =>
        selectedColors.some((color) =>
          (product.colors || [])
            .map((c) => c.toLowerCase())
            .includes(color.toLowerCase())
        )
      );
    }

    // Olcu filter
    if (selectedSizes.length > 0) {
      products = products.filter((product) =>
        selectedSizes.some((size) =>
          (product.sizes || [])
            .map((s) => s.toLowerCase())
            .includes(size.toLowerCase())
        )
      );
    }


    products = products.filter((product) => product.price <= maxPrice);

    setFilteredProducts(products);
  }, [
    query,
    selectedCategories,
    selectedColors,
    slug,
    subcategorySlug,
    allData,
    maxPrice,
    selectedSizes,
    handleFilterCategory,
  ]);

  return (
    <div className="products-page">
      <div className="mb-8 border-b border-stone-200 pb-6 dark:border-stone-800">
        <nav aria-label="Naviqasiya yolu" className="mb-3 text-xs text-stone-600 dark:text-stone-400">
          <Link to="/" className="hover:text-stone-950 hover:underline underline-offset-4 dark:hover:text-white">
            Ana səhifə
          </Link>
          {slug && (
            <>
              <span className="mx-2" aria-hidden="true">/</span>
              {subcategorySlug ? (
                <Link to={`/products/${slug}`} className="hover:text-stone-950 hover:underline underline-offset-4 dark:hover:text-white">
                  {slug}
                </Link>
              ) : (
                <span className="text-stone-900 dark:text-white">{slug}</span>
              )}
            </>
          )}
          {subcategorySlug && (
            <>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-stone-900 dark:text-white">{subcategorySlug}</span>
            </>
          )}
        </nav>
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-3xl font-light tracking-tight text-stone-900 dark:text-white md:text-4xl">
            {subcategorySlug || slug || "Bütün məhsullar"}
          </h1>
          <span className="shrink-0 text-sm text-stone-600 dark:text-stone-400">
            {filteredProducts.length} məhsul
          </span>
        </div>
      </div>
      <div className="products grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <ProductItem key={index} product={product} />
          ))
        ) : (
          <p className="col-span-full border border-stone-200 py-20 text-center text-base text-stone-600 dark:border-stone-800 dark:text-stone-300">
            Bu kateqoriya üçün məhsul yoxdur.
          </p>
        )}
      </div>
    </div>
  );
}
