import { useEffect, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Button } from "@/components/ui/button";
import { Loader2, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { storefrontApiRequest, STOREFRONT_PRODUCTS_QUERY, type ShopifyProduct } from "@/lib/shopify";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const Products = () => {
  const sectionRef = useScrollReveal<HTMLElement>();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore(state => state.addItem);
  const isCartLoading = useCartStore(state => state.isLoading);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await storefrontApiRequest(STOREFRONT_PRODUCTS_QUERY, { first: 10 });
        if (data?.data?.products?.edges) {
          setProducts(data.data.products.edges);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const handleAddToCart = async (product: ShopifyProduct) => {
    const variant = product.node.variants.edges[0]?.node;
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Agregado al carrito", {
      description: product.node.title,
      position: "top-center",
    });
  };

  return (
    <section id="productos" ref={sectionRef} className="scroll-reveal py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-copper text-xs tracking-[0.35em] uppercase mb-3">Colección 2026</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight text-balance">
            Nuestros Productos
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-copper" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No hay productos disponibles todavía.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {products.map((product) => {
              const image = product.node.images.edges[0]?.node;
              const price = product.node.priceRange.minVariantPrice;

              return (
                <article
                  key={product.node.id}
                  className="group relative bg-card rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
                >
                  <Link to={`/product/${product.node.handle}`}>
                    <div className="aspect-[3/4] overflow-hidden bg-muted">
                      {image ? (
                        <img
                          src={image.url}
                          alt={image.altText || product.node.title}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          Sin imagen
                        </div>
                      )}
                    </div>
                  </Link>
                  <div className="p-6">
                    <Link to={`/product/${product.node.handle}`}>
                      <h3 className="font-display text-lg font-semibold tracking-wide text-foreground hover:text-copper transition-colors">
                        {product.node.title}
                      </h3>
                    </Link>
                    <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{product.node.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-display text-lg font-semibold text-foreground tabular-nums">
                        {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
                      </span>
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleAddToCart(product)}
                        disabled={isCartLoading}
                        className="active:scale-95 transition-transform"
                      >
                        {isCartLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                          <>
                            <ShoppingCart className="w-4 h-4 mr-1" />
                            Agregar
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
