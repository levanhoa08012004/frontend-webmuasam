import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllCategories,
  postCreateNewProduct,
} from "../../../../services/apiServices";
import { toast } from "react-toastify";
import "./CreateProduct.scss";

const CreateProduct = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  // Load categories từ backend
  useEffect(() => {
    fetchAllCategories();
  }, []);

  const fetchAllCategories = async () => {
    try {
      const res = await getAllCategories();
      setAllCategories(res.data.result);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
      toast.error("Failed to load categories!");
    }
  };

  // Handle category selection
  const handleCategoryChange = (categoryId, categoryName) => {
    setSelectedCategories(prev => {
      const isSelected = prev.some(cat => cat.id === categoryId);
      if (isSelected) {
        return prev.filter(cat => cat.id !== categoryId);
      } else {
        return [...prev, { id: categoryId, name: categoryName }];
      }
    });
  };

  // Remove selected category
  const removeCategory = (categoryId) => {
    setSelectedCategories(prev => prev.filter(cat => cat.id !== categoryId));
  };

  // Handle drag and drop for images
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

  // Handle image file selection
  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files);
    handleImageFiles(files);
  };

  const handleImageFiles = (files) => {
    const validFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (validFiles.length !== files.length) {
      toast.warning("Some files were skipped (only images allowed)");
    }

    setImages(prev => [...prev, ...validFiles]);

    // Create preview URLs
    const newPreviews = validFiles.map(file => URL.createObjectURL(file));
    setPreviewImages(prev => [...prev, ...newPreviews]);
  };

  // Remove selected image
  const handleRemoveImage = (index) => {
    // Revoke URL to prevent memory leaks
    URL.revokeObjectURL(previewImages[index]);
    
    setImages(prev => prev.filter((_, i) => i !== index));
    setPreviewImages(prev => prev.filter((_, i) => i !== index));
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
    
    try {
      const categoryIds = selectedCategories.map(cat => cat.id);
      
      const res = await postCreateNewProduct(
        name.trim(),
        parseFloat(price),
        description.trim(),
        categoryIds,
        images
      );
      
      console.log("Response from create product:", res);
      
      if (res && res.statusCode === 201) {
        toast.success("Product created successfully!");
        navigate("/admins/manage-products");
      } else {
        toast.error("Failed to create product!");
      }
    } catch (error) {
      console.error("Error creating product:", error);
      toast.error("An error occurred while creating the product!");
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form
  // const resetForm = () => {
  //   setName("");
  //   setPrice("");
  //   setDescription("");
  //   setSelectedCategories([]);
  //   setImages([]);
  //   // Clean up preview URLs
  //   previewImages.forEach(url => URL.revokeObjectURL(url));
  //   setPreviewImages([]);
  // };

  // Clean up URLs on component unmount
  // useEffect(() => {
  //   return () => {
  //     previewImages.forEach(url => URL.revokeObjectURL(url));
  //   };
  // }, []);

  return (
    <div className="create-product">
      <h2 className="create-product__title">Create New Product</h2>
      
      <form className="create-product__form" onSubmit={handleSubmit}>
        {/* Product Name */}
        <div className="create-product__form-group">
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
        <div className="create-product__form-group">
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
        <div className="create-product__form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter product description"
          />
        </div>

        {/* Categories */}
        <div className="create-product__form-group">
          <div className="create-product__categories-label">Categories</div>
          <div className="create-product__categories-container">
            <div className="create-product__categories-grid">
              {allCategories.map((category) => (
                <div key={category.id} className="create-product__categories-item">
                  <input
                    type="checkbox"
                    id={`category-${category.id}`}
                    checked={selectedCategories.some(cat => cat.id === category.id)}
                    onChange={() => handleCategoryChange(category.id, category.name)}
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
            <div className="create-product__selected-categories">
              <div className="create-product__selected-categories-title">
                Selected Categories ({selectedCategories.length}):
              </div>
              <div className="create-product__selected-categories-list">
                {selectedCategories.map((category) => (
                  <div key={category.id} className="create-product__selected-categories-tag">
                    {category.name}
                    <button
                      type="button"
                      className="create-product__selected-categories-tag-remove"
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
        <div className="create-product__form-group">
          <label>Product Images</label>
          <div
            className={`create-product__images-upload ${dragOver ? 'drag-over' : ''}`}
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
            <div className="create-product__images-upload-text">
              Drop images here or click to select
            </div>
            <div className="create-product__images-upload-hint">
              Supports: JPG, PNG, GIF, WebP
            </div>
          </div>

          {/* Image Previews */}
          {previewImages.length > 0 && (
            <div className="create-product__images-preview">
              {previewImages.map((src, index) => (
                <div key={index} className="create-product__images-preview-item">
                  <img
                    src={src}
                    alt={`Preview ${index + 1}`}
                  />
                  <button
                    type="button"
                    className="create-product__images-preview-item-remove"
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
          className={`create-product__submit ${isLoading ? 'create-product__submit--loading' : ''}`}
          disabled={isLoading}
        >
          {isLoading ? 'Creating Product...' : 'Create Product'}
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;