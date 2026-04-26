const Search = ({ handleSearch }) => {
  return (
    <div className="pa2">
      <input
        className="pa3 ba b--green bg-lightest-blue"
        type="search"
        placeholder="Search by tag"
        onChange={(event) => handleSearch(event.target.value)}
      />
    </div>
  )
}

export default Search