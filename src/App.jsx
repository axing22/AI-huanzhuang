import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import ClothesGallery from './components/ClothesGallery';
import ResultDisplay from './components/ResultDisplay';
import { transformWithAPI } from './utils/api';

function App() {
  const [personImage, setPersonImage] = useState(null);
  const [clothes, setClothes] = useState([]);
  const [selectedClothes, setSelectedClothes] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePersonUpload = (imageData) => {
    setPersonImage(imageData);
    setResult(null); // Clear previous result
  };

  const handleClothesUpload = (imageData) => {
    setClothes(prev => [...prev, imageData]);
  };

  const handleClothesSelect = async (clothesItem) => {
    if (!personImage || loading) return;
    
    setSelectedClothes(clothesItem);
    setLoading(true);
    
    try {
      const transformedImage = await transformWithAPI(
        personImage.preview,
        clothesItem.preview
      );
      setResult(transformedImage);
    } catch (error) {
      console.error('Transformation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const canTransform = personImage && selectedClothes && !loading;

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl font-extralight text-darkgray mb-6 tracking-tight">
            AI 变装
          </h1>
          <p className="text-xl text-gray-500 font-light tracking-wide">
            Transform your style in one click
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent mx-auto mt-8"></div>
        </header>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Person Upload Section */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-medium text-darkgray mb-6 text-center">
              上传人物照片
            </h2>
            <ImageUploader
              onImageUpload={handlePersonUpload}
              placeholder="上传人物照片"
              preview={personImage?.preview}
            />
            {personImage && (
              <p className="text-xs text-gray-500 text-center mt-2">
                {personImage.name}
              </p>
            )}
          </div>

          {/* Clothes Gallery */}
          <div className="lg:col-span-1">
            <ClothesGallery
              clothes={clothes}
              onClothesUpload={handleClothesUpload}
              onClothesSelect={handleClothesSelect}
              selectedClothes={selectedClothes}
            />
          </div>

          {/* Result Display */}
          <div className="lg:col-span-1">
            <ResultDisplay result={result} loading={loading} />
          </div>
        </div>

        {/* Status Bar */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 text-sm text-gray-500 bg-white bg-opacity-60 px-8 py-4 rounded-full shadow-elegant backdrop-blur-sm">
            <div className={`flex items-center transition-smooth ${personImage ? 'text-emerald-600' : 'text-gray-400'}`}>
              <div className={`w-3 h-3 rounded-full mr-3 transition-smooth ${personImage ? 'bg-emerald-500 shadow-sm' : 'bg-gray-300'}`}></div>
              <span className="font-medium">人物照片</span>
            </div>
            <div className="w-px h-4 bg-gray-300"></div>
            <div className={`flex items-center transition-smooth ${selectedClothes ? 'text-emerald-600' : 'text-gray-400'}`}>
              <div className={`w-3 h-3 rounded-full mr-3 transition-smooth ${selectedClothes ? 'bg-emerald-500 shadow-sm' : 'bg-gray-300'}`}></div>
              <span className="font-medium">选择衣服</span>
            </div>
            <div className="w-px h-4 bg-gray-300"></div>
            <div className={`flex items-center transition-smooth ${result ? 'text-emerald-600' : 'text-gray-400'}`}>
              <div className={`w-3 h-3 rounded-full mr-3 transition-smooth ${result ? 'bg-emerald-500 shadow-sm' : 'bg-gray-300'}`}></div>
              <span className="font-medium">生成完成</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;