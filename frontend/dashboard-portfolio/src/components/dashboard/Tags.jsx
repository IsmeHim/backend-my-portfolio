import { useEffect, useState } from "react"
import AddTagModal from "./AddTagModal";
import { notify } from "../lib/notify";
import { api } from "../lib/api";

const Tags = () => {

    const [open, setOpen] = useState(false);
    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadTags = async () => {
        //fetch tags from backend
        try {
            const res = await api.get('/tags');
            setTags(res.data.tags);
            console.log('Tags fetched successfully:', res.data);
        } catch (error) {
            if (error.response){
                notify.err(error.response.data.message);
                return;
            }
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadTags();
    }, []);

    const deleteTag = async (id) => {
        if(!confirm('Are you sure you want to delete this tag?')) return;
        try {
            const res = await api.delete('/tags/' + id);
            loadTags();
            notify.ok(res.data.message);
            console.log('Tag deleted successfully:', res.data);

        } catch (error) {
            if(error.response){
                notify.err(error.response.data.message);
                return;
            }
        }
    }

  return (
    <div className='p-6 bg-gray-50 dark:bg-gray-900 min-h-screen'>
        <div className='flex items-center justify-between'>
            <h1 className='text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100'>Tags</h1>
            <button className='btn-pink'
                onClick={() => setOpen(true)}
            >Add new tag</button>
        </div>

        {
            open && (
                <AddTagModal setOpen={setOpen} loadTags={loadTags} />
            )
        }

        <div className='overflow-x-auto'>
            <table className='w-full md:w-72 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm'>
                <thead className='bg-gray-100 dark:bg-gray-700'>
                    <tr>
                        <th className='for-th'>Id</th>
                        <th className='for-th'>Name</th>
                        <th className='for-th'>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        tags.map((items, index) => (
                            <tr key={index} className='border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition'>
                                <td className='for-td'>{index + 1}</td>
                                <td className='for-td'>{items.name}</td>
                                <td className='for-td'>
                                    <button onClick={()=> deleteTag(items._id)} className="btn-red">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    }
                    {
                        loading && (
                            <tr>
                                <td colSpan="3" className="for-td text-center dark:text-white text-xl">Loading...</td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default Tags