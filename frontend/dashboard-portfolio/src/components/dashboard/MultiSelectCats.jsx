
const categoriesList = ["Frontend", "Backend", "Database", "Mobile", "Tools", "Learning"];

const MultiSelectCats = ({ selected, setSelected }) => {
  const toggleCategory = (cat) => {
    if (selected.includes(cat)) {
      setSelected(selected.filter(c => c !== cat));
    } else {
      setSelected([...selected, cat]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {categoriesList.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => toggleCategory(cat)}
          className={`px-3 py-1 rounded-full border transition ${
            selected.includes(cat)
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default MultiSelectCats;