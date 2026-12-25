import searchIcon from '../../assets/images/search.png'

function SearchBar() {
  return (
    <form>
      <input type="text" placeholder="Search location..." />
      <button type="submit"><img src={searchIcon} alt="Search" /></button>
    </form>
  );
}

export default SearchBar;