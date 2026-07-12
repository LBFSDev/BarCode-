import { useState } from "react";

const ProductImageUpload = ({ onImageSelected }) => {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    // Validate size (example: max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB");
      return;
    }

    setPreview(URL.createObjectURL(file));

    // Send file to parent form
    onImageSelected(file);
  };

  return (
    <div>
      <label>
        Product Image
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />

      {preview && (
        <div>
          <img
            src={preview}
            alt="Product preview"
            width="150"
            height="150"
            style={{
              objectFit: "cover",
              marginTop: "10px",
              borderRadius: "8px"
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ProductImageUpload;