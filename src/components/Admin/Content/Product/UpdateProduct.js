import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getAllCategories,
  getAllProductVariantsByProductId,
  getProductById,
  putUpdateProduct, // Changed from postCreateNewProduct
} from "../../../../services/apiServices";
import { toast } from "react-toastify";
import { FcPlus } from "react-icons/fc";
import TableProductVariant from "./ProductVariant/TableProductVariant";
import ModalCreateVariant from "./ProductVariant/ModalCreateVariant";
import ModalUpdateVariant from "./ProductVariant/ModalUpdateProduct";
import ModalDeleteVariant from "./ProductVariant/ModelDeleteVariant";
import _ from "lodash";
import "./UpdateProduct.scss";

function UpdateProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Product form states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  // Product variants states
  const [productVariants, setProductVariants] = useState([]);
  const [product, setProduct] = useState({});

  // Modal states
  const [showModalCreateVariant, setShowModalCreateVariant] = useState(false);
  const [showModalUpdateVariant, setShowModalUpdateVariant] = useState(false);
  const [showModalDeleteVariant, setShowModalDeleteVariant] = useState(false);

  const [dataUpdate, setDataUpdate] = useState({});
  const [dataDelete, setDataDelete] = useState({});

  // Load initial data
  useEffect(() => {
    if (!id) {
      return;
    }
    fetchAllCategories();
    fetchProductById();
    fetchAllProductVariants();

  }, [id]);

  // Populate form when product data is loaded
  useEffect(() => {
    if (!_.isEmpty(product)) {
      setName(product.name || "");
      setPrice(product.price?.toString() || "");
      setDescription(product.description || "");

      // Set selected categories with both id and name
      const productCategories = product.categories || [];
      setSelectedCategories(
        productCategories.map((cat) => ({
          id: cat.id,
          name: cat.name,
        }))
      );

      // Handle existing images
      const existingImages = product.images || [];
      setImages(existingImages);
      setPreviewImages(
        existingImages.map((img) =>
          img.url
            ? `data:image/jpeg;base64,${img.url}`
            : `data:image/jpeg;base64,${img}`
        )
      );
    }
  }, [product]);

  const fetchAllProductVariants = async () => {
    try {
      const res = await getAllProductVariantsByProductId(id);
      setProductVariants(res.data);
    } catch (error) {
      console.error("Failed to fetch product variants:", error);
    }
  };

  const fetchProductById = async () => {
    try {
      const res = await getProductById(id);
      setProduct(res.data);
    } catch (error) {
      console.error("Failed to fetch product:", error);
      toast.error("Failed to load product data!");
    }
  };

  const fetchAllCategories = async () => {
    try {
      const res = await getAllCategories();
      setAllCategories(res.data.result);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
      toast.error("Failed to load categories!");
    }
  };

  // Category selection handlers
  const handleCategoryChange = (categoryId, categoryName) => {
    setSelectedCategories((prev) => {
      const isSelected = prev.some((cat) => cat.id === categoryId);
      if (isSelected) {
        return prev.filter((cat) => cat.id !== categoryId);
      } else {
        return [...prev, { id: categoryId, name: categoryName }];
      }
    });
  };

  const removeCategory = (categoryId) => {
    setSelectedCategories((prev) =>
      prev.filter((cat) => cat.id !== categoryId)
    );
  };

  // Image handling
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleImageFiles(files);
  };

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files);
    handleImageFiles(files);
  };

  const handleImageFiles = (files) => {
    const validFiles = files.filter((file) => file.type.startsWith("image/"));

    if (validFiles.length !== files.length) {
      toast.warning("Some files were skipped (only images allowed)");
    }

    setImages((prev) => [...prev, ...validFiles]);

    // Create preview URLs for new files
    const newPreviews = validFiles.map((file) => URL.createObjectURL(file));
    setPreviewImages((prev) => [...prev, ...newPreviews]);
  };

  const handleRemoveImage = (index) => {
    // Check if it's a new file (has blob URL) to revoke it
    const imageToRemove = previewImages[index];
    if (imageToRemove && imageToRemove.startsWith("blob:")) {
      URL.revokeObjectURL(imageToRemove);
    }

    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviewImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Form validation
  const validateForm = () => {
    if (!name.trim()) {
      toast.error("Product name is required!");
      return false;
    }
    if (!price || parseFloat(price) <= 0) {
      toast.error("Please enter a valid price!");
      return false;
    }
    return true;
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    function base64ToFile(base64String, filename) {
      const arr = base64String.split(",");
      const mime = arr[0].match(/:(.*?);/)[1]; // lấy mime type
      const bstr = atob(arr[1]); // decode base64
      let n = bstr.length;
      const u8arr = new Uint8Array(n);

      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }

      return new File([u8arr], filename, { type: mime });
    }

    try {
      const categoryIds = selectedCategories.map((cat) => cat.id);

      // Filter out existing images (strings) from new files (File objects)
      const newImageFiles = images.filter((img) => img instanceof File);
      const existingImageFiles = images
        .filter(
          (img) => typeof img === "string" && img.startsWith("data:image")
        ) // chỉ lấy base64
        .map((base64, index) => base64ToFile(base64, `image_${index}.png`));

      const allFiles = [...newImageFiles, ...existingImageFiles];

      const res = await putUpdateProduct(
        // Use update API instead of create
        id, // Pass product ID
        name.trim(),
        parseFloat(price),
        description.trim(),
        categoryIds,
        allFiles
      );

      console.log("Response from update product:", res);

      if (res && res.statusCode === 200) {
        toast.success("Product updated successfully!");
        navigate("/admins/manage-products");
      } else {
        toast.error("Failed to update product!");
      }
    } catch (error) {
      console.error("Error updating product:", error);
      toast.error("An error occurred while updating the product!");
    } finally {
      setIsLoading(false);
    }
  };

  // Variant modal handlers
  const handleClickBtnUpdate = (variant) => {
    setShowModalUpdateVariant(true);
    setDataUpdate(variant);
  };

  const resetUpdateData = () => {
    setDataUpdate({});
  };

  const handleClickBtnDelete = (variant) => {
    setShowModalDeleteVariant(true);
    setDataDelete(variant);
  };

  // Clean up URLs on component unmount
  useEffect(() => {
    return () => {
      previewImages.forEach((url) => {
        if (url.startsWith("blob:")) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [previewImages]);

  return (
    <div className="update-product">
      <h1 className="update-product__title">Update Product</h1>

      <div className="update-product__content">
        {/* Product Form Section */}
        <div className="update-product__form-section">
          <h3>Product Information</h3>

          <form className="update-product__form" onSubmit={handleSubmit}>
            {/* Product Name */}
            <div className="update-product__form-group">
              <label htmlFor="name">Product Name *</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter product name"
                required
              />
            </div>

            {/* Price */}
            <div className="update-product__form-group">
              <label htmlFor="price">Price *</label>
              <input
                id="price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price"
                min="0"
                step="0.01"
                required
              />
            </div>

            {/* Description */}
            <div className="update-product__form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter product description"
              />
            </div>

            {/* Categories */}
            <div className="update-product__form-group">
              <div className="update-product__categories-label">Categories</div>
              <div className="update-product__categories-container">
                <div className="update-product__categories-grid">
                  {allCategories.map((category) => (
                    <div
                      key={category.id}
                      className="update-product__categories-item"
                    >
                      <input
                        type="checkbox"
                        id={`category-${category.id}`}
                        checked={selectedCategories.some(
                          (cat) => cat.id === category.id
                        )}
                        onChange={() =>
                          handleCategoryChange(category.id, category.name)
                        }
                      />
                      <label htmlFor={`category-${category.id}`}>
                        {category.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected Categories Display */}
              {selectedCategories.length > 0 && (
                <div className="update-product__selected-categories">
                  <div className="update-product__selected-categories-title">
                    Selected Categories ({selectedCategories.length}):
                  </div>
                  <div className="update-product__selected-categories-list">
                    {selectedCategories.map((category) => (
                      <div
                        key={category.id}
                        className="update-product__selected-categories-tag"
                      >
                        {category.name}
                        <button
                          type="button"
                          className="update-product__selected-categories-tag-remove"
                          onClick={() => removeCategory(category.id)}
                          title="Remove category"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Images */}
            <div className="update-product__form-group">
              <label>Product Images</label>
              <div
                className={`update-product__images-upload ${
                  dragOver ? "drag-over" : ""
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImagesChange}
                />
                <div className="update-product__images-upload-text">
                  Drop images here or click to select
                </div>
                <div className="update-product__images-upload-hint">
                  Supports: JPG, PNG, GIF, WebP
                </div>
              </div>

              {/* Image Previews */}
              {previewImages.length > 0 && (
                <div className="update-product__images-preview">
                  {previewImages.map((src, index) => (
                    <div
                      key={index}
                      className="update-product__images-preview-item"
                    >
                      <img src={src} alt={`Preview ${index + 1}`} />
                      <button
                        type="button"
                        className="update-product__images-preview-item-remove"
                        onClick={() => handleRemoveImage(index)}
                        title="Remove image"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`update-product__submit ${
                isLoading ? "update-product__submit--loading" : ""
              }`}
              disabled={isLoading}
            >
              {isLoading ? "Updating Product..." : "Update Product"}
            </button>
          </form>
        </div>

        {/* Product Variants Section */}
        <div className="update-product__variant-section">
          <h3>Product Variants</h3>

          <div className="update-product__variant-actions">
            <div className="btn-add-new">
              <button
                className="btn btn-primary"
                onClick={() => setShowModalCreateVariant(true)}
              >
                <FcPlus />
                Add new variant
              </button>
            </div>
          </div>

          <div className="table-users-container">
            <TableProductVariant
              listProductVariant={productVariants}
              handleClickBtnUpdate={handleClickBtnUpdate}
              handleClickBtnDelete={handleClickBtnDelete}
              fetchAllProductVariants={fetchAllProductVariants}
            />
          </div>

          {/* Modals */}
          <ModalCreateVariant
            show={showModalCreateVariant}
            setShow={setShowModalCreateVariant}
            fetchAllProductVariants={fetchAllProductVariants}
            productId={id}
          />
          <ModalUpdateVariant
            show={showModalUpdateVariant}
            setShow={setShowModalUpdateVariant}
            dataUpdate={dataUpdate}
            resetUpdateData={resetUpdateData}
            fetchAllProductVariants={fetchAllProductVariants}
            productId={id}
          />
          <ModalDeleteVariant
            show={showModalDeleteVariant}
            setShow={setShowModalDeleteVariant}
            dataDelete={dataDelete}
            fetchAllProductVariants={fetchAllProductVariants}
          />
        </div>
      </div>
    </div>
  );
}

export default UpdateProduct;
