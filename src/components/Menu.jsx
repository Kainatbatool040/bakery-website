import { useMemo, useState } from 'react';
import { MinusIcon, PlusIcon, SearchIcon } from './Icons';

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

const DIETARY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'bestseller', label: 'Bestsellers' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'pre-order', label: 'Pre-Order' },
];

export default function Menu({ intro, categories, categoryImages, cartItems, onAddItem, onUpdateQty }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeDietary, setActiveDietary] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const cartQtyMap = useMemo(() => {
    const map = {};
    cartItems.forEach((item) => {
      map[item.id] = item.quantity;
    });
    return map;
  }, [cartItems]);

  const totalCount = useMemo(
    () => categories.reduce((acc, cat) => acc + cat.items.length, 0),
    [categories]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return categories
      .filter((category) => activeCategory === 'all' || category.id === activeCategory)
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => {
          const matchesDietary =
            activeDietary === 'all' ||
            (item.filters && item.filters.includes(activeDietary));
          const matchesQuery =
            !normalizedQuery ||
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            (item.note && item.note.toLowerCase().includes(normalizedQuery));
          return matchesDietary && matchesQuery;
        }),
      }))
      .filter((category) => category.items.length > 0);
  }, [categories, activeCategory, activeDietary, normalizedQuery]);

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveDietary('all');
    setSearchQuery('');
  };

  return (
    <section id="menu" className="menu-section" aria-labelledby="menu-heading">
      <div className="container">
        <div className="section-header-centered">
          <span className="kicker">Baked Daily</span>
          <h2 id="menu-heading">Our Morning <em>Menu</em></h2>
          <p className="section-intro">{intro}</p>
        </div>

        <div className="menu-controls">
          <div className="filter-tabs" role="tablist" aria-label="Filter menu by category">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All <span className="tab-count">{totalCount}</span>
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.shortTitle || category.title}{' '}
                <span className="tab-count">{category.items.length}</span>
              </button>
            ))}
          </div>

          <div className="menu-utility-row">
            <div className="search-wrap">
              <SearchIcon />
              <input
                type="search"
                placeholder="Search loaves, croissants, cookies..."
                aria-label="Search bakery menu"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="dietary-pills" role="group" aria-label="Filter by attribute">
              {DIETARY_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={`diet-pill ${activeDietary === filter.id ? 'active' : ''}`}
                  onClick={() => setActiveDietary(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="menu-empty">
            <p>No bakes matched your search. Try another flavor or clear your filters.</p>
            <button type="button" className="btn btn-secondary" onClick={handleResetFilters}>
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="menu-categories">
            {filteredCategories.map((category) => (
              <article key={category.id} className="menu-category-block">
                <div className="category-banner">
                  <div className="category-banner-media">
                    <img
                      src={categoryImages[category.id]}
                      alt={`${category.title} displayed fresh on wooden counter`}
                    />
                  </div>
                  <div className="category-banner-copy">
                    <span className="kicker">{category.subtitle}</span>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                  </div>
                </div>

                <div className="menu-items-grid">
                  {category.items.map((item) => {
                    const qty = cartQtyMap[item.id] || 0;
                    return (
                      <div key={item.id} className={`menu-item-card ${qty > 0 ? 'in-bag' : ''}`}>
                        <div className="menu-item-top">
                          <div>
                            <h4 className="item-name">{item.name}</h4>
                            {item.badges && item.badges.length > 0 && (
                              <div className="item-badges">
                                {item.badges.map((badge) => (
                                  <span
                                    key={badge}
                                    className={`item-badge ${badge.toLowerCase().replace(/\s+/g, '-')}`}
                                  >
                                    {badge}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <span className="item-price">{formatPrice(item.price)}</span>
                        </div>

                        <p className="item-desc">{item.description}</p>

                        <div className="menu-item-footer">
                          <span className="item-meta">{item.note}</span>
                          {qty === 0 ? (
                            <button
                              type="button"
                              className="add-btn"
                              onClick={() => onAddItem(item)}
                              aria-label={`Add ${item.name} to pickup bag`}
                            >
                              <PlusIcon /> Add
                            </button>
                          ) : (
                            <div className="qty-stepper compact" aria-label={`Quantity for ${item.name}`}>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, qty - 1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                <MinusIcon />
                              </button>
                              <span>{qty}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, qty + 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                <PlusIcon />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
