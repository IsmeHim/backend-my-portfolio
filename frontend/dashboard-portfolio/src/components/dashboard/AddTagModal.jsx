import { useState } from "react";
import { api } from "../lib/api"
import { notify } from "../lib/notify"
import { X } from "lucide-react";

const AddTagModal = ({ setOpen, loadTags }) => {

    const [tagName, setTagName] = useState("");

    const createTag = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/tags', {
                name: tagName
            })
            loadTags();
            notify.ok(res.data.message);
            console.log('Tag created successfully:', res.data);
            setOpen(false);

            //clear form
            setTagName("");
        } catch (error) {
            if (error.response){
                notify.err(error.response.data.message);
                return;
            }
            console.error('Error creating tag:', error);
        }
    }

  return (
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'
    onClick={() => setOpen(false)}
    >
        <div className='bg-white p-6 rounded shadow-lg w-80 relative'
        onClick={(e) => e.stopPropagation()}
        >
            <div className='flex items-center justify-between mb-4'>
                <h2 className="text-xl font-semibold">
                    Add your new tags.
                </h2>
                <X size={24} onClick={()=> setOpen(false)} />
            </div>

            <form onSubmit={createTag}>
                <input 
                    type="text" 
                    value={tagName}
                    onChange={(e) => setTagName(e.target.value)}
                    placeholder='Tag Name'
                    className='w-full mb-4 px-3 py-2 border border-gray-300 rounded'
                />
                <div className='flex items-center gap-4'>
                    <button 
                        className='btn-blue'
                        type='submit'
                        >Save
                    </button>

                    <button 
                        className='btn-red'
                        type='button'
                        onClick={()=> setOpen(false)}
                    >Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default AddTagModal