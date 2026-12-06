import { useState } from "react";
import TabButton from "./TabButton";
import ProductReviewItem from "./ProductReviewItem";

export default function ReviewandDescription({ findProduct }) {
  const [activeTab, setActiveTab] = useState("Təsvir");

  return (
    <div className="mx-auto my-10 w-full max-w-7xl">
      <div className="flex flex-col space-y-8">
        <div
          role="tablist"
          className="flex items-center gap-6 border-b border-stone-200 dark:border-stone-700 sm:gap-10"
        >
          <TabButton
            label="Təsvir"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            Təsvir
          </TabButton>
          <TabButton
            label="Rəylər"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            Rəylər ({findProduct.reviews.length})
          </TabButton>
        </div>

        {activeTab === "Təsvir" && (
          <div className="text-stone-700 dark:text-stone-200 leading-relaxed">
            <p className="max-w-3xl text-base font-light sm:text-lg">{findProduct.description}</p>
          </div>
        )}

        {activeTab === "Rəylər" && (
          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {findProduct.reviews.map((review) => (
              <ProductReviewItem review={review} key={review.id}></ProductReviewItem>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
