import React, { Component } from 'react';
import RepHeader from '@/components/RepHeader';
import RepLeftSidebar from '@/components/RepLeftSidebar';
import RepMainContent from '@/components/RepMainContent';
import RepRightSidebar from '@/components/RepRightSidebar';

interface RepHomeState {
  mobileMenuOpen: boolean;
}

class RepHome extends Component<{}, RepHomeState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      mobileMenuOpen: false,
    };
  }

  toggleMobileMenu = () => {
    this.setState(prevState => ({
      mobileMenuOpen: !prevState.mobileMenuOpen
    }));
  };

  render() {
    return (
      <div className="bg-gray-50 text-foreground font-sans min-h-screen">
        <RepHeader 
          mobileMenuOpen={this.state.mobileMenuOpen}
          toggleMobileMenu={this.toggleMobileMenu}
        />
        
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <RepLeftSidebar />
            <RepMainContent />
            <RepRightSidebar />
          </div>
        </div>
      </div>
    );
  }
}

export default RepHome;
