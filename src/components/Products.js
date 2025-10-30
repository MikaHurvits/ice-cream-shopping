import { useState } from "react";
import { useProducts } from "../context/ProductsContext"; // Use ProductsContext
import SearchFilter from "../components/SearchFilter";
import "./Products.css";
import Footer from "../components/Footer";
import { FaIceCream } from "react-icons/fa"; // Ice cream icon from FontAwesome

const Products = () => {
  const { products, toggleInStock } = useProducts(); // Access products and toggleInStock from context
  const [hoveredProductId, setHoveredProductId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const productsPerPage = 8;

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const getProductTitleById = (id) => {
    const product = products.find((product) => product.id === id);
    return product ? product.title : "Unknown Product";
  };

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <div className="products-page">
      <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div className="products-grid">
        {currentProducts.map((product) => {
          const isBundle = product.ingredients.length > 0;
          const productClass = product.in_stock ? "product-card in-stock" : "product-card out-of-stock";
          return (
            <div
              key={product.id}
              className={productClass}
              onMouseEnter={() => setHoveredProductId(product.id)}
              onMouseLeave={() => setHoveredProductId(null)}
            >
              <h1>{product.title}</h1>
              <p>{isBundle && <FaIceCream size={25} />}</p>

              {isBundle && hoveredProductId === product.id && (
                <div className="flavors-popup">
                  {/* <h3>Flavors in Bundle:</h3> */}
                  <ul className="flavors-list">
                    {product.ingredients.map((flavor, index) => (
                      <li key={index}>
                        {flavor.number_of_scoops}x {getProductTitleById(flavor.product_id)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {!isBundle && (
                <button onClick={() => toggleInStock(product.id)}>
                  Toggle stock
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => handlePageChange(index + 1)}
            className={currentPage === index + 1 ? "active" : ""}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Products;



// displaying and managing the list of products.
// The products state and toggleInStock function are accessed from ProductsContext.
// The filteredProducts array is derived from the products state based on the searchTerm.
// Clicking the "Toggle stock" button calls the toggleInStock function from ProductsContext to update the product's stock status.
// key responsibilities:
// Display Products:

// Renders a grid of products, differentiating between standalone flavors and bundles.
// Uses icons and hover effects to enhance the user experience.
// Search and Filter:

// Allows users to search for products by title using the SearchFilter component.
// Filters the displayed products based on the search term.
// Pagination:

// Implements pagination to display a limited number of products per page.
// Provides navigation buttons to switch between pages.
// Toggle Stock Status:

// Provides a button to toggle the in-stock status of standalone flavors using the toggleInStock function from ProductsContext.