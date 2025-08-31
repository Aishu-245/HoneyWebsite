import React, { Component } from 'react';

class RepMainContent extends Component {
  render() {
    return (
      <main className="lg:col-span-6 order-1 lg:order-2">
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          {/* Product Header */}
          <div className="mb-6">
            <h1 
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-2"
              data-testid="text-product-title"
            >
              Manuka Honey UMF 24+ MGO 1122+
            </h1>
            <div className="flex items-center space-x-4 mb-3">
              <div className="flex items-center space-x-2">
                <span 
                  className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold"
                  data-testid="text-umf-rating"
                >
                  UMF 24+
                </span>
                <span 
                  className="bg-accent text-gray-800 px-3 py-1 rounded-full text-sm font-semibold"
                  data-testid="text-mgo-rating"
                >
                  MGO 1122+
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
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
              </div>
              <span 
                className="text-gray-600 text-sm"
                data-testid="text-review-count"
              >
                4.8 (127 reviews)
              </span>
            </div>
          </div>

          {/* Product Image */}
          <div className="mb-6">
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg p-8 text-center">
              <div className="relative inline-block">
                <div className="w-48 h-48 md:w-56 md:h-56 bg-primary rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <div className="absolute -top-3 -right-3 w-12 h-16 bg-green-500 rounded-full transform rotate-45"></div>
                  <div className="w-40 h-40 md:w-48 md:h-48 bg-primary rounded-lg flex items-center justify-center text-white shadow-inner">
                    <div className="text-center">
                      <div className="text-white text-lg md:text-xl font-bold mb-2">MANUKA</div>
                      <div className="text-white text-sm">UMF 24+</div>
                      <div className="text-white text-sm">MGO 1122+</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Description */}
          <div className="mb-6">
            <p 
              className="text-gray-600 leading-relaxed"
              data-testid="text-product-description"
            >
              This premium UMF 24+ Manuka honey comes from the pristine forests of New Zealand. 
              With an MGO rating of 1122+, this honey offers exceptional antibacterial properties 
              and a rich, complex flavor profile that honey connoisseurs appreciate.
            </p>
          </div>

          {/* Quick Features */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-primary font-bold text-lg">UMF 24+</div>
              <div className="text-gray-600 text-sm">Premium Grade</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-primary font-bold text-lg">MGO 1122+</div>
              <div className="text-gray-600 text-sm">High Potency</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-primary font-bold text-lg">250g</div>
              <div className="text-gray-600 text-sm">Net Weight</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-green-600 font-bold text-lg">100%</div>
              <div className="text-gray-600 text-sm">Natural</div>
            </div>
          </div>

          {/* Certification Badges */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">Quality Certifications</h4>
            <div className="flex justify-center flex-wrap gap-3">
              <img 
                src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571470/Screenshot_2025-08-30_215449_ogvjwo.png" 
                alt="Certification Badge 1" 
                className="w-16 h-16 object-contain"
                data-testid="img-certification-1"
              />
              <img 
                src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571570/Screenshot_2025-08-30_215507_ww5udu.png" 
                alt="Certification Badge 2" 
                className="w-16 h-16 object-contain"
                data-testid="img-certification-2"
              />
              <img 
                src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571612/Screenshot_2025-08-30_215521_rbqlnk.png" 
                alt="Certification Badge 3" 
                className="w-16 h-16 object-contain"
                data-testid="img-certification-3"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button 
              className="w-full bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              data-testid="button-add-to-cart"
            >
              Add to Cart - $89.99
            </button>
            <button 
              className="w-full bg-accent text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
              data-testid="button-buy-now"
            >
              Buy Now
            </button>
            
            <div className="text-center text-sm text-gray-600 pt-2">
              <p>✓ Free shipping over $75 • ✓ 30-day returns • ✓ Secure payment</p>
            </div>
          </div>
        </div>
      </main>
    );
  }
}

export default RepMainContent;
