import React from 'react';
import ImageUploader from './ImageUploader';

const ClothesGallery = ({ clothes, onClothesUpload, onClothesSelect, selectedClothes }) => {
  const handleNewClothesUpload = (imageData) => {
    onClothesUpload(imageData);
  };

  return (
    <div className="w-full">
      <h3 className="text-lg font-medium text-darkgray mb-6 text-center">
        选择服装
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
        {/* 上传新衣服卡片 */}
        <ImageUploader
          onImageUpload={handleNewClothesUpload}
          placeholder="添加衣服"
          className="aspect-square"
        />
        
        {/* 已上传的衣服展示 */}
        {clothes.map((item, index) => (
          <div
            key={index}
            onClick={() => onClothesSelect(item)}
            className={`
              aspect-square cursor-pointer rounded-xl overflow-hidden
              transition-smooth shadow-elegant
              ${selectedClothes?.preview === item.preview 
                ? 'ring-4 ring-blue-400 ring-opacity-80 scale-[0.98] shadow-lg' 
                : 'hover:scale-[1.02] hover:shadow-lg hover:ring-2 hover:ring-gray-300 hover:ring-opacity-50'
              }
            `}
          >
            <img
              src={item.preview}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      
      {clothes.length === 0 && (
        <div className="text-center py-8">
          <p className="text-sm text-gray-500">
            还没有上传任何衣服
          </p>
        </div>
      )}
    </div>
  );
};

export default ClothesGallery;