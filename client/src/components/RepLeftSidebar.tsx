import React, { Component } from 'react';
import RepNestedCheckbox from './RepNestedCheckbox';

class RepLeftSidebar extends Component {
  render() {
    return (
      <aside className="lg:col-span-3 order-2 lg:order-1">
        <div className="space-y-4">
          {/* Product Information Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <img 
              src="https://res.cloudinary.com/dziohm02t/image/upload/v1756572122/Screenshot_2025-08-30_215738_hhzpjb.png" 
              alt="Manuka Honey Product Details" 
              className="w-full rounded-lg"
              data-testid="img-product-details"
            />
          </div>
            
          {/* Filter Options */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <RepNestedCheckbox />
          </div>
          
          {/* Price and Stock Info */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <h3 className="font-semibold text-lg text-primary mb-4">Product Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Price:</span>
                <span className="font-bold text-primary text-lg">$89.99</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Stock:</span>
                <span className="text-green-600 font-medium">In Stock</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping:</span>
                <span className="text-gray-800">Free over $75</span>
              </div>
              <div className="pt-2 border-t border-gray-200">
                <div className="flex items-center space-x-1 mb-2">
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                  <span className="text-gray-600 text-xs ml-1">(127 reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    );
  }
}

export default RepLeftSidebar;
