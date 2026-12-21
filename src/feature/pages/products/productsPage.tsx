import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import Footer from "../../../components/layout/Footer";
import OptimizedImage from "../../../components/ui/OptimizedImage";
import { ProductDetailSkeleton } from "../../../components/ui/ProductSkeleton";
import SEO from "../../../components/ui/SEO";
import { useProducts } from "../../../hooks/useProducts";
import { useCart } from "../../../hooks/useCart";
import {
  formatPrice,
  getActiveMarkdown,
  showNotification,
} from "../../../utils/helpers";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getById, getRecommendations } = useProducts();
  const { addToCart } = useCart();
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [recommendations, setRecommendations] = useState<Product[]>([]);

  useEffect(() => {
    if (!id) {
      navigate("/");
      return;
    }

    const product = getById(id);
    if (!product) {
      navigate("/");
      return;
    }

    setCurrentProduct(product);
    setSelectedSize(product.sizes[0] || "");
    setSelectedColor(product.colors[0] || "");
    setCurrentImageIndex(0);

    const recommended = getRecommendations(3, id);
    setRecommendations(recommended);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id, navigate, getById, getRecommendations]);

  if (!currentProduct) {
    return (
      <div className="min-h-screen flex flex-col justify-between">
        <ProductDetailSkeleton />
        <Footer />
      </div>
    );
  }

  const changeMainImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  const handleAddToCartClick = () => {
    if (!currentProduct || currentProduct.isSoldOut) return;
    addToCart(currentProduct, selectedSize, selectedColor, quantity);
    showNotification(
      `Added ${quantity}x ${currentProduct.name}${currentProduct.isPreOrder ? " (Pre-Order)" : ""} to your bag! 🛍️`,
      "success",
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title={currentProduct.name}
        description={currentProduct.description.slice(0, 160)}
        ogImage={`/images/pics/${currentProduct.images[0]}`}
        ogType="product"
      />
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="mb-4">
              <OptimizedImage
                src={`/images/pics/${currentProduct.images[currentImageIndex]}`}
                alt={currentProduct.name}
                className="w-full rounded-sm shadow-md cursor-pointer"
                width={800}
                height={800}
                priority
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {currentProduct.images.map((img, index) => (
                <div
                  key={index}
                  className={`thumbnail cursor-pointer w-20 h-20 rounded transition overflow-hidden ${
                    currentImageIndex === index
                      ? "ring-2 ring-black opacity-100"
                      : "hover:opacity-75 opacity-60"
                  }`}
                  onClick={() => changeMainImage(index)}>
                  <OptimizedImage
                    src={`/images/pics/${img}`}
                    alt={`${currentProduct.name} - Image ${index + 1}`}
                    className="w-full h-full object-cover"
                    width={80}
                    height={80}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-col gap-2 mb-6">
              <div className="flex flex-wrap items-center gap-4">
                <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none">
                  {currentProduct.name}
                </h1>
                {currentProduct.isSoldOut && (
                  <span className="bg-red-600 text-white px-3 py-1 text-sm font-bold tracking-widest uppercase rounded">
                    Sold Out
                  </span>
                )}
                {currentProduct.isPreOrder && !currentProduct.isSoldOut && (
                  <span className="bg-ink text-white px-3 py-1 text-xs font-bold tracking-widest uppercase rounded-xs">
                    Pre-Order
                  </span>
                )}
              </div>

              <div className="text-2xl font-medium text-ink flex flex-wrap items-center gap-x-3 gap-y-2">
                {getActiveMarkdown(currentProduct.markdown) ? (
                  <>
                    <span className="line-through text-neutral-400 opacity-80 text-xl">
                      {formatPrice(currentProduct.price)}
                    </span>
                    <span className="text-red-600 font-bold text-3xl">
                      {formatPrice(
                        getActiveMarkdown(currentProduct.markdown)!.salePrice,
                      )}
                    </span>
                    <span className="bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-xs uppercase tracking-wider whitespace-nowrap shadow-xs">
                      SALE
                    </span>
                    <span className="bg-neutral-900 text-white text-xs px-2.5 py-1 rounded-xs uppercase tracking-wide whitespace-nowrap">
                      Valid Until{" "}
                      {new Date(
                        getActiveMarkdown(currentProduct.markdown)!.endDate,
                      ).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </>
                ) : (
                  <span>{formatPrice(currentProduct.price)}</span>
                )}
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label
                  htmlFor="size-select"
                  className="block text-lg font-semibold mb-2">
                  Size:
                </label>
                <select
                  id="size-select"
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full border border-gray-300 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-brand">
                  {currentProduct.sizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="color-select"
                  className="block text-lg font-semibold mb-2">
                  Color:
                </label>
                <select
                  id="color-select"
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-full border border-gray-300 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-brand">
                  {currentProduct.colors.map((color) => (
                    <option key={color} value={color}>
                      {color}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quantity-select"
                  className="block text-lg font-semibold mb-2">
                  Quantity:
                </label>
                <select
                  id="quantity-select"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-brand">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {currentProduct.isSoldOut ? (
              <button
                disabled
                className="w-full bg-gray-300 cursor-not-allowed text-white font-semibold text-sm uppercase tracking-[0.2em] py-5 rounded-none transition">
                Out of Stock
              </button>
            ) : (
              <button
                onClick={handleAddToCartClick}
                className="w-full bg-ink hover:bg-neutral-800 active:scale-[0.99] text-white font-semibold text-sm uppercase tracking-[0.2em] py-4.5 rounded-none transition cursor-pointer flex items-center justify-center gap-2.5 shadow-md group">
                <ShoppingBag className="w-4 h-4 transition-transform group-hover:scale-110" />
                <span>{currentProduct.isPreOrder ? "Pre-Order Now" : "Add to Bag"}</span>
              </button>
            )}

            <div className="mt-8 p-6 bg-stone text-ink">
              {currentProduct.fit && (
                <p className="text-xl font-bold mb-2">
                  FIT | {currentProduct.fit}
                </p>
              )}
              <p className="text-base">{currentProduct.description}</p>
            </div>
          </div>
        </div>
      </section>

      <hr className="container mx-auto border-t border-ink/15 my-12" />

      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight mb-8">
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              aria-label={`View ${product.name} ${product.isSoldOut ? "(Sold Out)" : `- ${formatPrice(product.price)}`}`}>
              <div className="cardImageBorder relative">
                <div className="overflow-hidden rounded mb-4 relative">
                  <OptimizedImage
                    src={`/images/pics/${product.images[0]}`}
                    alt={product.name}
                    className={`imageHoverEffect ${product.isSoldOut ? "grayscale" : ""}`}
                    width={400}
                    height={400}
                  />
                  {product.isPreOrder && !product.isSoldOut && (
                    <div className="absolute top-2.5 left-2.5 z-10">
                      <span className="bg-ink text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 shadow-md rounded-xs">
                        Pre-Order
                      </span>
                    </div>
                  )}
                  {product.isSoldOut && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10 pointer-events-none rounded">
                      <span className="bg-black text-white px-4 py-1 text-sm font-bold tracking-widest uppercase -rotate-12 shadow-lg border border-white">
                        Sold Out
                      </span>
                    </div>
                  )}
                </div>
                <p className="font-bold text-center mb-2">{product.name}</p>
                {product.isSoldOut ? (
                  <span className="bg-gray-400 text-white font-bold py-2 px-4 rounded w-full mx-auto block max-w-fit text-center text-xs tracking-wider">
                    SOLD OUT
                  </span>
                ) : (
                  <span className="purchaseBtn block text-center">
                    {getActiveMarkdown(product.markdown) ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="line-through text-neutral-400 opacity-80 text-sm">
                          {formatPrice(product.price)}
                        </span>
                        <span className="text-red-600 font-bold">
                          {formatPrice(
                            getActiveMarkdown(product.markdown)!.salePrice,
                          )}
                        </span>
                        <span className="bg-red-600 text-white text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-xs">
                          SALE
                        </span>
                      </span>
                    ) : (
                      formatPrice(product.price)
                    )}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductDetailPage;
