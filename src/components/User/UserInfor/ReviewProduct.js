import React, { useEffect, useState } from "react";

import { toast } from "react-toastify";
import { Button, Modal } from "react-bootstrap";
import {
  addReview,
  getAccount,
} from "../../../services/apiServices";
function ReviewProduct(props) {
  const [rating, setRating] = useState(0); // ⭐ số sao user chọn
  const [hover, setHover] = useState(0); // ⭐ hiển thị khi hover
  const [comment, setComment] = useState("");
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [account, setAccount] = useState("");

  const createdAt = new Date();

  const { show, setShow, productId } = props;

  const handleClose = () => {
    setRating(0);
    setComment("");
    setImages([]);
    setPreviewImages([]);
    setShow(false);
  };
  // ============================
  // Chọn số sao
  // ============================
  const renderStars = () => {
    return [...Array(5)].map((_, index) => {
      const starValue = index + 1;
      return (
        <span
          key={starValue}
          onClick={() => setRating(starValue)}
          onMouseEnter={() => setHover(starValue)}
          onMouseLeave={() => setHover(0)}
          style={{
            cursor: "pointer",
            fontSize: "30px",
            marginRight: "5px",
            color: starValue <= (hover || rating) ? "gold" : "gray",
          }}
        >
          ★
        </span>
      );
    });
  };

  // ============================
  // Xử lý ảnh
  // ============================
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
    const newPreviews = validFiles.map((file) => URL.createObjectURL(file));
    setPreviewImages((prev) => [...prev, ...newPreviews]);
  };
  const handleRemoveImage = (index) => {
    URL.revokeObjectURL(previewImages[index]);
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviewImages((prev) => prev.filter((_, i) => i !== index));
  };

  // ============================
  // Validate + Submit
  // ============================
  const validateForm = () => {
    if (rating === 0) {
      toast.error("Please select a rating!");
      return false;
    }
    if (!comment.trim()) {
      toast.error("Comment is required!");
      return false;
    }
    return true;
  };
  useEffect(() => {
    fetchAccount();
  }, []);
  const fetchAccount = async () => {
    let account = await getAccount();
    setAccount(account.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      const res = await addReview(
        comment.trim(),
        rating, // ⭐ rating đúng
        new Date(createdAt).toISOString(), // 🕒 gửi ISO string cho Instant
        images,
        productId,
        account.id
      );
      console.log("Response:", res);
      if (res && res.statusCode === 201) {
        toast.success("Review created successfully!");
        handleClose();
      } else {
        toast.error("Failed to create review!");
      }
    } catch (error) {
      console.error("Error creating review:", error);
      toast.error("An error occurred!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Modal
        backdrop="static"
        show={show}
        onHide={handleClose}
        size="xl"
        className="modal-add-user"
      >
        <Modal.Header closeButton>
          <Modal.Title>Add new Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="create-product__form" onSubmit={handleSubmit}>
            {/* Rating */}
            <div className="create-product__form-group">
              <label>Rating</label>
              <div>{renderStars()}</div>
              <p>Bạn đã chọn: {rating} sao</p>
            </div>

            {/* Comment */}
            <div className="create-product__form-group">
              <label htmlFor="description">Comment</label>
              <textarea
                id="description"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Enter your review"
              />
            </div>

            {/* Images */}
            <div className="create-product__form-group">
              <label>Images</label>
              <div
                className={`create-product__images-upload ${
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
                <div className="create-product__images-upload-text">
                  Drop images here or click to select
                </div>
                <div className="create-product__images-upload-hint">
                  Supports: JPG, PNG, GIF, WebP
                </div>
              </div>
              {previewImages.length > 0 && (
                <div className="create-product__images-preview">
                  {previewImages.map((src, index) => (
                    <div
                      key={index}
                      className="create-product__images-preview-item"
                    >
                      <img src={src} alt={`Preview ${index + 1}`} />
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
              className={`create-product__submit ${
                isLoading ? "create-product__submit--loading" : ""
              }`}
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleSubmit()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ReviewProduct;
