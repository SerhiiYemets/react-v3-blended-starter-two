import css from './SearchBox.module.css';

interface SearchBoxProps {
  value: string;
  onSearch: (value: string) => void;
}

function SearchBox({ value, onSearch }: SearchBoxProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onSearch(e.target.value)}
      placeholder="Search posts..."
      className={css.input} 
    />
  );
}

export default SearchBox;