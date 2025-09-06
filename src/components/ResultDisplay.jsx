import React from 'react';

const ResultDisplay = ({ result, loading }) => {
  if (loading) {
    return (
      <div className="w-full max-w-md mx-auto">
        <h3 className="text-lg font-medium text-darkgray mb-6 text-center">
          生成结果
        </h3>
        <div className="aspect-square bg-lightgray rounded-xl overflow-hidden animate-pulse-soft flex items-center justify-center">
          <div className="text-center">
            <svg 
              className="animate-spin h-8 w-8 text-mediumgray mx-auto mb-4" 
              fill="none" 
              viewBox="0 0 24 24"
            >
              <circle 
                cx="12" 
                cy="12" 
                r="10" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeDasharray="32" 
                strokeDashoffset="32"
                className="opacity-25"
              />
              <path 
                fill="currentColor" 
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                className="opacity-75"
              />
            </svg>
            <p className="text-sm text-darkgray">
              正在生成换装效果...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="w-full max-w-md mx-auto">
        <h3 className="text-lg font-medium text-darkgray mb-6 text-center">
          生成结果
        </h3>
        <div className="aspect-square bg-lightgray rounded-xl overflow-hidden flex items-center justify-center border-2 border-dashed border-mediumgray">
          <div className="text-center">
            <svg 
              className="h-12 w-12 text-mediumgray mx-auto mb-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={1.5} 
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
              />
            </svg>
            <p className="text-sm text-darkgray">
              上传人物照片和选择衣服开始换装
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <h3 className="text-lg font-medium text-darkgray mb-6 text-center">
        生成结果
      </h3>
      <div className="aspect-square rounded-xl overflow-hidden shadow-lg">
        <img 
          src={result} 
          alt="换装结果" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mt-4 flex justify-center">
        <button
          onClick={() => {
            const link = document.createElement('a');
            link.href = result;
            link.download = 'ai-dresser-result.jpg';
            link.click();
          }}
          className="px-8 py-3 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-xl hover:from-gray-800 hover:to-gray-900 transition-smooth text-sm font-medium shadow-elegant hover:shadow-lg transform hover:-translate-y-0.5"
        >
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
            下载图片
          </span>
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;