import { useEffect, useState } from "react"
import { api } from "../lib/api"
import { notify } from "../lib/notify"

const MultiSelectTags = ({ selected, setSelected }) => {

    const [tags, setTags] = useState([])

    useEffect(() => {
        const tagsList = async () => {
            try {
                const res = await api.get('/tags')
                setTags(res.data.tags)
                console.log(res.data.message, res.data.tags)
            } catch (error) {
                notify.err(error.response.data.message);
            }
        };
        tagsList();
    }, []);

    const toggleTags = (cat) => {
    if (selected.includes(cat)) {
      setSelected(selected.filter(c => c !== cat));
    } else {
      setSelected([...selected, cat]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {tags.map((cat) => (
        <button
          key={cat._id}
          type="button"
          onClick={() => toggleTags(cat.name)}
          className={`px-3 py-1 rounded-full border transition ${
            selected.includes(cat.name)
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}

export default MultiSelectTags