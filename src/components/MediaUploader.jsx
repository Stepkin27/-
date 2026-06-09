import React, { useState, useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';

const MediaUploader = ({ onMediaSelect, onClose, type = 'post' }) => {
  const [preview, setPreview] = useState(null);
  const [mediaType, setMediaType] = useState(null);
  const [caption, setCaption] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [category, setCategory] = useState('General');
  const fileInputRef = useRef(null);

  const categories = ['General', 'Travel', 'Architecture', 'Interior', 'Fashion', 'Photography', 'Art', 'Food'];

  const processFile = (file) => {
    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');
    
    if (!isVideo && !isImage) {
      alert('Please select an image or video file');
      return null;
    }
    
    // Ограничения по размеру
    if (isVideo && file.size > 100 * 1024 * 1024) {
      alert('Video file is too large (max 100MB)');
      return null;
    }
    if (isImage && file.size > 20 * 1024 * 1024) {
      alert('Image file is too large (max 20MB)');
      return null;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      setMediaType(isVideo ? 'video' : 'image');
      
      setIsUploading(true);
      let progressValue = 0;
      const interval = setInterval(() => {
        progressValue += 10;
        setProgress(progressValue);
        if (progressValue >= 100) {
          clearInterval(interval);
          setIsUploading(false);
        }
      }, isVideo ? 200 : 100);
    };
    reader.readAsDataURL(file);
  };

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) processFile(file);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
      'video/*': ['.mp4', '.mov', '.avi', '.webm']
    },
    maxFiles: 1,
    multiple: false
  });

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) processFile(file);
  };

  const handleCameraUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*,video/*';
    input.capture = 'environment';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) processFile(file);
    };
    input.click();
  };

  const handleSubmit = () => {
    if (preview && !isUploading) {
      onMediaSelect({
        url: preview,
        type: mediaType,
        caption: caption,
        category: category
      });
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3 style={{ marginBottom: 16 }}>
          {type === 'story' ? 'Add Story' : 'Create Post'}
        </h3>

        {!preview ? (
          <>
            <div 
              {...getRootProps()} 
              style={{
                border: '2px dashed #ccc',
                borderRadius: 20,
                padding: '40px 20px',
                textAlign: 'center',
                cursor: 'pointer',
                background: isDragActive ? '#f0f8ff' : '#fafafa',
                marginBottom: 16,
                transition: 'all 0.3s'
              }}
            >
              <input {...getInputProps()} />
              <div style={{ fontSize: 48, marginBottom: 12 }}>📸</div>
              <div style={{ fontWeight: 500, marginBottom: 8 }}>
                {isDragActive ? 'Drop your file here' : 'Drag & drop an image or video'}
              </div>
              <div style={{ fontSize: 12, color: '#666' }}>or click to select</div>
              <div style={{ fontSize: 11, color: '#999', marginTop: 8 }}>
                Supports: JPG, PNG, GIF, MP4, MOV (max 100MB)
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button
                onClick={() => fileInputRef.current?.click()}
                style={{
                  padding: '10px 20px',
                  background: '#0095f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: 30,
                  cursor: 'pointer'
                }}
              >
                📁 Browse
              </button>
              <button
                onClick={handleCameraUpload}
                style={{
                  padding: '10px 20px',
                  background: '#efefef',
                  border: 'none',
                  borderRadius: 30,
                  cursor: 'pointer'
                }}
              >
                📷 Camera
              </button>
            </div>
            <input 
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />
          </>
        ) : (
          <>
            <div style={{ marginBottom: 16 }}>
              {mediaType === 'video' ? (
                <video 
                  src={preview} 
                  controls 
                  style={{ width: '100%', maxHeight: 400, borderRadius: 20, background: '#000' }}
                />
              ) : (
                <img 
                  src={preview} 
                  alt="Preview" 
                  style={{ width: '100%', maxHeight: 400, borderRadius: 20, objectFit: 'cover' }}
                />
              )}
            </div>

            {type !== 'story' && (
              <>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ width: '100%', padding: 12, borderRadius: 40, marginBottom: 12, border: '1px solid #ddd' }}
                >
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
                <textarea 
                  placeholder="Write a caption..." 
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  rows={2}
                  style={{ width: '100%', padding: 12, borderRadius: 20, border: '1px solid #ddd', marginBottom: 12 }}
                />
              </>
            )}

            {isUploading && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ background: '#e0e0e0', borderRadius: 10, overflow: 'hidden' }}>
                  <div style={{ width: `${progress}%`, background: '#0095f6', height: 4 }} />
                </div>
                <div style={{ fontSize: 12, textAlign: 'center', marginTop: 4 }}>Processing... {progress}%</div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 12 }}>
              <button 
                onClick={() => { setPreview(null); setMediaType(null); setCaption(''); setProgress(0); setIsUploading(false); }}
                style={{ flex: 1, padding: 12, background: '#efefef', borderRadius: 40, border: 'none', cursor: 'pointer' }}
              >
                ← Back
              </button>
              <button 
                onClick={handleSubmit}
                disabled={isUploading}
                style={{ 
                  flex: 2, padding: 12, background: '#0095f6', color: 'white', borderRadius: 40, border: 'none',
                  cursor: isUploading ? 'not-allowed' : 'pointer', opacity: isUploading ? 0.6 : 1
                }}
              >
                Share {type === 'story' ? 'Story' : 'Post'}
              </button>
            </div>
          </>
        )}
        <button onClick={onClose} style={{ marginTop: 16, padding: 12, background: '#eee', borderRadius: 40, border: 'none', width: '100%', cursor: 'pointer' }}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default MediaUploader;