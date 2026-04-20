import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Loader2, FileText, Trash2, RefreshCw } from 'lucide-react';

const UploadSection = ({ onAnalyze, isAnalyzing }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [fileDetails, setFileDetails] = useState(null);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    if (!file.type.match('image.*')) {
      alert('Please upload an image file (JPG, PNG, JPEG)');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target.result);
      setFileDetails({
        name: file.name,
        size: (file.size / 1024).toFixed(2) + ' KB'
      });
    };
    reader.readAsDataURL(file);
  };

  const onButtonClick = () => {
    inputRef.current.click();
  };

  const removeImage = () => {
    setSelectedImage(null);
    setFileDetails(null);
  };

  return (
    <div className="card animate-fade-in">
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Upload size={24} color="var(--primary)" />
        Upload Sample Image
      </h2>

      <form 
        className={`upload-area ${dragActive ? 'drag-active' : ''} ${selectedImage ? 'has-image' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={!selectedImage ? onButtonClick : undefined}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple={false}
          onChange={handleChange}
          style={{ display: 'none' }}
        />

        {!selectedImage ? (
          <div className="upload-placeholder">
            <div className="icon-circle">
              <Upload size={40} />
            </div>
            <p className="main-text">Drag & drop image here</p>
            <p className="sub-text">Support: JPG, PNG, JPEG</p>
            <button type="button" className="btn btn-outline" style={{ marginTop: '1rem' }} onClick={onButtonClick}>
              Browse Files
            </button>
          </div>
        ) : (
          <div className="preview-container">
            <img src={selectedImage} alt="Preview" className="image-preview" />
          </div>
        )}
      </form>

      {selectedImage && !isAnalyzing && (
        <div className="file-info-container animate-fade-in">
          <div className="file-info">
            <div className="icon-square">
              <ImageIcon size={20} color="var(--primary)" />
            </div>
            <div>
              <p className="file-name">{fileDetails.name}</p>
              <p className="file-size">{fileDetails.size}</p>
            </div>
          </div>
          <div className="file-actions">
            <button className="btn-icon" onClick={onButtonClick} title="Change Image">
              <RefreshCw size={18} />
            </button>
            <button className="btn-icon btn-icon-danger" onClick={removeImage} title="Remove Image">
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      )}

      {selectedImage && (
        <button 
          className="btn btn-primary" 
          style={{ width: '100%', marginTop: '1.5rem', height: '3.5rem' }}
          disabled={isAnalyzing}
          onClick={() => onAnalyze(selectedImage)}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              AI analyzing image...
            </>
          ) : (
            'Analyze Image'
          )}
        </button>
      )}

    </div>
  );
};

export default UploadSection;
