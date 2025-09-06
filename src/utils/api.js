// Nano Banana API integration
const API_KEY = '10dda8da-8ecc-4102-bc00-e6e7d0c9d775:9c787df2cac5f4b0f0edaa4a7ce63885';
const API_BASE_URL = 'https://fal.run/fal-ai/nano-banana/edit';
const UPLOAD_URL = 'https://fal.run/storage/upload';

// Upload image to fal.ai storage and get a public URL
const uploadImageToFal = async (dataUrl) => {
  try {
    // Convert data URL to blob
    const response = await fetch(dataUrl);
    const blob = await response.blob();
    
    // Create FormData for upload
    const formData = new FormData();
    formData.append('file', blob, 'image.jpg');
    
    // Upload to fal.ai storage
    const uploadResponse = await fetch(UPLOAD_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Key ${API_KEY}`,
      },
      body: formData,
    });

    if (!uploadResponse.ok) {
      throw new Error(`Upload failed: ${uploadResponse.status}`);
    }

    const uploadResult = await uploadResponse.json();
    return uploadResult.url;
  } catch (error) {
    console.error('Image upload to fal.ai failed:', error);
    // Fallback to data URL (might not work with API but we'll try)
    return dataUrl;
  }
};

export const transformWithNanoBanana = async (personImage, clothesImage) => {
  try {
    // Upload images to fal.ai storage to get public URLs
    const personImageUrl = await uploadImageToFal(personImage);
    const clothesImageUrl = await uploadImageToFal(clothesImage);
    
    // Prepare the API request
    const requestData = {
      prompt: "Change the person's clothing to match the style and appearance of the provided garment. Keep the person's face, pose, and body proportions exactly the same, only replace the clothing items.",
      image_urls: [personImageUrl, clothesImageUrl],
      num_images: 1,
      output_format: "jpeg",
      sync_mode: true
    };

    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Key ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    
    // Extract the generated image URL from the response
    if (result.images && result.images.length > 0) {
      return result.images[0].url;
    } else {
      throw new Error('No images returned from API');
    }
  } catch (error) {
    console.error('Nano Banana API error:', error);
    // Fall back to mock for development/testing
    console.log('Falling back to mock API...');
    return await mockTransform(personImage, clothesImage);
  }
};

// Mock API for development fallback
const mockTransform = async (personImage, clothesImage) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(personImage);
    }, 2000);
  });
};

// Main transform function - tries real API first, falls back to mock
export const transformWithAPI = async (personImage, clothesImage) => {
  return await transformWithNanoBanana(personImage, clothesImage);
};