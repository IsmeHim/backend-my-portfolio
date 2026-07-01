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
            setOpen(false);
            setTagName("");
        } catch (error) {
            if (error.response){
                notify.err(error.response.data.message);
                return;
            }
        }
    }

    return (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4'
            onClick={() => setOpen(false)}
        >
            <div className='card-glass w-full max-w-md p-8 relative slide-in-up'
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={() => setOpen(false)}
                    className='absolute top-4 right-4 btn-icon hover:bg-red-600/30'
                >
                    <X size={20} />
                </button>

                {/* Header */}
                <div className='mb-6'>
                    <h2 className="heading-large !mb-2">Create New Tag</h2>
                    <p className='text-gray-400'>Add a tag to categorize your projects</p>
                </div>

                {/* Form */}
                <form onSubmit={createTag} className='space-y-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Tag Name <span className='text-red-400'>*</span>
                        </label>
                        <input 
                            type="text" 
                            value={tagName}
                            onChange={(e) => setTagName(e.target.value)}
                            placeholder='e.g., Frontend, Backend, DevOps'
                            className='input-modern'
                            required
                        />
                    </div>

                    {/* Buttons */}
                    <div className='flex gap-3 pt-6 border-t border-white/10'>
                        <button 
                            className='flex-1 btn-blue'
                            type='submit'
                        >
                            Create Tag
                        </button>
                        <button 
                            className='flex-1 btn-secondary'
                            type='button'
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddTagModal