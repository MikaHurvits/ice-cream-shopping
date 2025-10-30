import './SearchFilter.css';

const SearchFilter = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search-filter">
      <input 
        className="search-bar" 
        type="text" 
        placeholder="Search products by title here..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}  
      />
    </div>
  );
};

export default SearchFilter;
