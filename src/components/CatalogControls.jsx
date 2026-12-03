export const defaultFilters = { query: '', category: '', sort: '' };

export default function CatalogControls({ filters, categories, onChange }) {
  function change(event) {
    onChange({ ...filters, [event.target.name]: event.target.value });
  }

  return (
    <form className="filters" role="search" aria-label="Поиск и фильтры"
      onSubmit={(event) => event.preventDefault()} onReset={(event) => {
        event.preventDefault();
        onChange(defaultFilters);
      }}>
      <div className="field">
        <label htmlFor="query">Поиск по названию</label>
        <input id="query" name="query" type="search" placeholder="Например, лампа" value={filters.query} onChange={change} />
      </div>
      <div className="field">
        <label htmlFor="category">Категория</label>
        <select id="category" name="category" value={filters.category} onChange={change}>
          <option value="">Все категории</option>
          {categories.map((category) => <option key={category}>{category}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="sort">Сортировка</label>
        <select id="sort" name="sort" value={filters.sort} onChange={change}>
          <option value="">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title">По названию</option>
        </select>
      </div>
      <button className="button secondary" type="reset">Сбросить</button>
    </form>
  );
}
