import React, { Component } from 'react';

interface CheckboxItem {
  id: string;
  name: string;
  checked: boolean;
  indeterminate: boolean;
  children?: CheckboxItem[];
}

interface RepNestedCheckboxState {
  selectAll: {
    checked: boolean;
    indeterminate: boolean;
  };
  categories: {
    fruits: {
      checked: boolean;
      indeterminate: boolean;
      items: CheckboxItem[];
    };
    vegetables: {
      checked: boolean;
      indeterminate: boolean;
      items: CheckboxItem[];
    };
  };
}

class RepNestedCheckbox extends Component<{}, RepNestedCheckboxState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      selectAll: {
        checked: false,
        indeterminate: false,
      },
      categories: {
        fruits: {
          checked: false,
          indeterminate: false,
          items: [
            { id: 'apple', name: 'Apple', checked: false, indeterminate: false },
            { id: 'banana', name: 'Banana', checked: false, indeterminate: false },
            { id: 'orange', name: 'Orange', checked: false, indeterminate: false },
          ],
        },
        vegetables: {
          checked: false,
          indeterminate: false,
          items: [
            { id: 'carrot', name: 'Carrot', checked: false, indeterminate: false },
            { id: 'broccoli', name: 'Broccoli', checked: false, indeterminate: false },
            { id: 'spinach', name: 'Spinach', checked: false, indeterminate: false },
          ],
        },
      },
    };
  }

  updateSelectAllState = () => {
    const { categories } = this.state;
    const allItems = [...categories.fruits.items, ...categories.vegetables.items];
    const checkedCount = allItems.filter(item => item.checked).length;

    this.setState(prevState => ({
      ...prevState,
      selectAll: {
        checked: checkedCount === allItems.length && checkedCount > 0,
        indeterminate: checkedCount > 0 && checkedCount < allItems.length,
      },
    }));
  };

  updateCategoryState = (categoryKey: 'fruits' | 'vegetables') => {
    this.setState(prevState => {
      const category = prevState.categories[categoryKey];
      const checkedCount = category.items.filter(item => item.checked).length;
      
      return {
        ...prevState,
        categories: {
          ...prevState.categories,
          [categoryKey]: {
            ...category,
            checked: checkedCount === category.items.length && checkedCount > 0,
            indeterminate: checkedCount > 0 && checkedCount < category.items.length,
          },
        },
      };
    }, this.updateSelectAllState);
  };

  handleSelectAll = (checked: boolean) => {
    this.setState(prevState => ({
      selectAll: {
        checked,
        indeterminate: false,
      },
      categories: {
        fruits: {
          ...prevState.categories.fruits,
          checked,
          indeterminate: false,
          items: prevState.categories.fruits.items.map(item => ({
            ...item,
            checked,
            indeterminate: false,
          })),
        },
        vegetables: {
          ...prevState.categories.vegetables,
          checked,
          indeterminate: false,
          items: prevState.categories.vegetables.items.map(item => ({
            ...item,
            checked,
            indeterminate: false,
          })),
        },
      },
    }));
  };

  handleCategoryChange = (categoryKey: 'fruits' | 'vegetables', checked: boolean) => {
    this.setState(prevState => ({
      ...prevState,
      categories: {
        ...prevState.categories,
        [categoryKey]: {
          ...prevState.categories[categoryKey],
          checked,
          indeterminate: false,
          items: prevState.categories[categoryKey].items.map(item => ({
            ...item,
            checked,
            indeterminate: false,
          })),
        },
      },
    }), this.updateSelectAllState);
  };

  handleItemChange = (categoryKey: 'fruits' | 'vegetables', itemId: string, checked: boolean) => {
    this.setState(prevState => ({
      ...prevState,
      categories: {
        ...prevState.categories,
        [categoryKey]: {
          ...prevState.categories[categoryKey],
          items: prevState.categories[categoryKey].items.map(item =>
            item.id === itemId ? { ...item, checked, indeterminate: false } : item
          ),
        },
      },
    }), () => this.updateCategoryState(categoryKey));
  };

  render() {
    const { selectAll, categories } = this.state;

    return (
      <div>
        <h3 
          className="text-lg font-semibold mb-4 text-primary"
          data-testid="text-filter-title"
        >
          Filter Options
        </h3>
        <div className="space-y-3">
          {/* Select All */}
          <label className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
            <input
              type="checkbox"
              checked={selectAll.checked}
              ref={(input) => {
                if (input) input.indeterminate = selectAll.indeterminate;
              }}
              className="rounded border-gray-300 text-primary focus:ring-primary focus:ring-2"
              onChange={(e) => this.handleSelectAll(e.target.checked)}
              data-testid="checkbox-select-all"
            />
            <span className="font-medium text-gray-900">Select All</span>
          </label>
          
          {/* Fruits Category */}
          <div className="ml-4 space-y-2">
            <label className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
              <input
                type="checkbox"
                checked={categories.fruits.checked}
                ref={(input) => {
                  if (input) input.indeterminate = categories.fruits.indeterminate;
                }}
                className="checkbox-indeterminate rounded border-gray-300 text-primary focus:ring-primary focus:ring-2"
                onChange={(e) => this.handleCategoryChange('fruits', e.target.checked)}
                data-testid="checkbox-fruits"
              />
              <span className="font-medium text-gray-800">Fruits</span>
            </label>
            <div className="ml-6 space-y-2">
              {categories.fruits.items.map((item) => (
                <label key={item.id} className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-1 rounded text-sm">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    className="rounded border-gray-300 text-primary focus:ring-primary focus:ring-1"
                    onChange={(e) => this.handleItemChange('fruits', item.id, e.target.checked)}
                    data-testid={`checkbox-${item.id}`}
                  />
                  <span className="text-gray-700">{item.name}</span>
                </label>
              ))}
            </div>
          </div>
          
          {/* Vegetables Category */}
          <div className="ml-4 space-y-2">
            <label className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
              <input
                type="checkbox"
                checked={categories.vegetables.checked}
                ref={(input) => {
                  if (input) input.indeterminate = categories.vegetables.indeterminate;
                }}
                className="checkbox-indeterminate rounded border-gray-300 text-primary focus:ring-primary focus:ring-2"
                onChange={(e) => this.handleCategoryChange('vegetables', e.target.checked)}
                data-testid="checkbox-vegetables"
              />
              <span className="font-medium text-gray-800">Vegetables</span>
            </label>
            <div className="ml-6 space-y-2">
              {categories.vegetables.items.map((item) => (
                <label key={item.id} className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-1 rounded text-sm">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    className="rounded border-gray-300 text-primary focus:ring-primary focus:ring-1"
                    onChange={(e) => this.handleItemChange('vegetables', item.id, e.target.checked)}
                    data-testid={`checkbox-${item.id}`}
                  />
                  <span className="text-gray-700">{item.name}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default RepNestedCheckbox;
