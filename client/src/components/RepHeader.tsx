import React, { Component } from 'react';

interface RepHeaderProps {
  mobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
}

class RepHeader extends Component<RepHeaderProps> {
  render() {
    const { mobileMenuOpen, toggleMobileMenu } = this.props;

    return (
      <header className="bg-white sticky top-0 z-40">
        {/* Main header with logo and navigation */}
        <div className="border-b border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-primary">New Zealand Honey Co.</h1>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-8">
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-primary transition-colors font-medium"
                  data-testid="link-shop"
                >
                  Shop
                </a>
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-primary transition-colors font-medium"
                  data-testid="link-about"
                >
                  About
                </a>
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-primary transition-colors font-medium"
                  data-testid="link-quality"
                >
                  Quality
                </a>
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-primary transition-colors font-medium"
                  data-testid="link-recipes"
                >
                  Recipes
                </a>
                <a 
                  href="#" 
                  className="text-gray-700 hover:text-primary transition-colors font-medium"
                  data-testid="link-contact"
                >
                  Contact
                </a>
              </nav>

              {/* Cart and User Icons */}
              <div className="hidden md:flex items-center space-x-4">
                <button className="text-gray-700 hover:text-primary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
                <button className="text-gray-700 hover:text-primary relative">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17a1 1 0 011 1v0a1 1 0 01-1 1H7a1 1 0 01-1-1v0" />
                  </svg>
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">2</span>
                </button>
              </div>

              {/* Mobile hamburger menu */}
              <div className="md:hidden">
                <button 
                  className="text-gray-700 hover:text-primary"
                  onClick={toggleMobileMenu}
                  data-testid="button-mobile-menu"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Header banner image */}
        <div className="relative">
          <img 
            src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571299/Header_jqwexg.jpg" 
            alt="New Zealand Honey Co. Header" 
            className="w-full h-32 md:h-48 object-cover" 
            data-testid="header-image"
          />
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-2xl md:text-4xl font-bold mb-2">Premium Manuka Honey</h2>
              <p className="text-sm md:text-lg">From the pristine forests of New Zealand</p>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div 
          className={`mobile-menu md:hidden ${mobileMenuOpen ? 'block' : 'hidden'} bg-white border-b border-gray-200`}
          data-testid="mobile-menu"
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              <a 
                href="#" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                data-testid="mobile-link-shop"
              >
                Shop
              </a>
              <a 
                href="#" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                data-testid="mobile-link-about"
              >
                About
              </a>
              <a 
                href="#" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                data-testid="mobile-link-quality"
              >
                Quality
              </a>
              <a 
                href="#" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                data-testid="mobile-link-recipes"
              >
                Recipes
              </a>
              <a 
                href="#" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                data-testid="mobile-link-contact"
              >
                Contact
              </a>
              
              <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
                <button className="text-gray-700 hover:text-primary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
                <button className="text-gray-700 hover:text-primary relative">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17a1 1 0 011 1v0a1 1 0 01-1 1H7a1 1 0 01-1-1v0" />
                  </svg>
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">2</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  }
}

export default RepHeader;
