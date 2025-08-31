import React, { Component } from 'react';

class RepRightSidebar extends Component {
  render() {
    return (
      <aside className="lg:col-span-3 order-3">
        <div className="space-y-4">
          {/* UMF & MGO Theory Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <h3 
              className="text-lg font-semibold mb-3 text-primary"
              data-testid="text-theory-title"
            >
              Understanding UMF & MGO
            </h3>
            <img 
              src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571830/Screenshot_2025-08-30_215701_vaflzh.png" 
              alt="UMF MGO Theory Content" 
              className="w-full rounded-lg mb-3"
              data-testid="img-theory-content"
            />
            
            <div className="space-y-3 text-sm">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">UMF (Unique Manuka Factor)</h4>
                <p className="text-gray-600 text-xs leading-relaxed">
                  UMF measures the antibacterial strength of Manuka honey. UMF 24+ indicates premium grade quality.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">MGO (Methylglyoxal)</h4>
                <p className="text-gray-600 text-xs leading-relaxed">
                  MGO is the active compound. MGO 1122+ represents exceptionally high potency.
                </p>
              </div>
            </div>
          </div>

          {/* Product Information Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <h3 
              className="text-lg font-semibold mb-3 text-primary"
              data-testid="text-info-title"
            >
              Product Information
            </h3>
            <img 
              src="https://res.cloudinary.com/dziohm02t/image/upload/v1756572096/Screenshot_2025-08-30_215643_fzvxok.png" 
              alt="Product Information Content" 
              className="w-full rounded-lg mb-3"
              data-testid="img-product-info"
            />
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Origin:</span>
                <span className="font-medium">New Zealand</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Harvest:</span>
                <span className="font-medium">Wild Manuka</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Testing:</span>
                <span className="font-medium">Lab Verified</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Size:</span>
                <span className="font-medium">250g</span>
              </div>
            </div>
          </div>

          {/* Quality Certifications */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <h3 
              className="text-lg font-semibold mb-3 text-primary"
              data-testid="text-certifications-title"
            >
              Certifications
            </h3>
            <div className="grid grid-cols-3 gap-2 mb-3">
              <img 
                src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571658/Screenshot_2025-08-30_215554_yku5kc.png" 
                alt="Certification Badge 4" 
                className="w-12 h-12 object-contain mx-auto"
                data-testid="img-certification-4"
              />
              <img 
                src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571702/Screenshot_2025-08-30_215609_zfa9mh.png" 
                alt="Certification Badge 5" 
                className="w-12 h-12 object-contain mx-auto"
                data-testid="img-certification-5"
              />
              <img 
                src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571745/Screenshot_2025-08-30_215627_hntfno.png" 
                alt="Certification Badge 6" 
                className="w-12 h-12 object-contain mx-auto"
                data-testid="img-certification-6"
              />
            </div>
            
            <div className="text-xs text-gray-600 space-y-1">
              <p>✓ UMF Licensed</p>
              <p>✓ Lab Tested</p>
              <p>✓ NZ Certified</p>
            </div>
          </div>

          {/* Health Benefits */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <h3 
              className="text-lg font-semibold mb-3 text-primary"
              data-testid="text-benefits-title"
            >
              Health Benefits
            </h3>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                <span className="text-gray-700">Antibacterial properties</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                <span className="text-gray-700">Supports immune system</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                <span className="text-gray-700">Aids digestive health</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                <span className="text-gray-700">Natural wound healing</span>
              </div>
            </div>
          </div>

          {/* Usage Instructions */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <h3 
              className="text-lg font-semibold mb-3 text-primary"
              data-testid="text-usage-title"
            >
              How to Use
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-gray-50 p-3 rounded-lg">
                <h5 className="font-medium mb-1 text-gray-900">Daily Wellness</h5>
                <p className="text-gray-600 text-xs">
                  1-2 teaspoons daily on empty stomach
                </p>
              </div>
              
              <div className="bg-gray-50 p-3 rounded-lg">
                <h5 className="font-medium mb-1 text-gray-900">Therapeutic</h5>
                <p className="text-gray-600 text-xs">
                  1 teaspoon 3x daily before meals
                </p>
              </div>
              
              <p className="text-xs text-gray-500">
                Not suitable for children under 12 months.
              </p>
            </div>
          </div>
        </div>
      </aside>
    );
  }
}

export default RepRightSidebar;
