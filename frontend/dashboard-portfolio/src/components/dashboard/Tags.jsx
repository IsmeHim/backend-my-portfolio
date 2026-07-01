import { useEffect, useState } from "react"
import AddTagModal from "./AddTagModal";
import { notify } from "../lib/notify";
import { api } from "../lib/api";
import { Plus, Trash2, Tag, Sparkles } from "lucide-react";

const Tags = () => {
    const [open, setOpen] = useState(false);
    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadTags = async () => {
        try {
            const res = await api.get('/tags');
            setTags(res.data.tags);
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
        } catch (error) {
            if(error.response){
                notify.err(error.response.data.message);
                return;
            }
        }
    }

    return (
        <div className='min-h-screen'>
            {/* Header */}
            <div className='mb-8 slide-in-down'>
                <div className='flex items-center justify-between mb-2'>
                    <h1 className='heading-tech text-4xl'>
                        Tag Management
                    </h1>
                    <button 
                        className='btn-pink flex items-center gap-2'
                        onClick={() => setOpen(true)}
                    >
                        <Plus size={20} />
                        Add New Tag
                    </button>
                </div>
                <p className='text-gray-400'>Organize and categorize your projects</p>
            </div>

            {open && <AddTagModal setOpen={setOpen} loadTags={loadTags} />}

            {/* Loading State */}
            {loading && (
                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className='card-glass h-24 animate-pulse'></div>
                    ))}
                </div>
            )}

            {/* Tags Grid */}
            {!loading && (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {tags.length === 0 ? (
                        <div className='col-span-full text-center py-12 card-glass'>
                            <Tag className='w-12 h-12 mx-auto text-gray-400 mb-4' />
                            <p className='text-gray-400'>No tags yet. Create your first tag!</p>
                        </div>
                    ) : (
                        tags.map((tag, index) => (
                            <div 
                                key={tag._id} 
                                className='card-glass card-hover p-6 group flex items-center justify-between'
                            >
                                <div className='flex items-center gap-4 flex-1'>
                                    {/* Icon */}
                                    <div className='w-12 h-12 rounded-lg bg-gradient-to-br from-pink-600/20 to-purple-600/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                                        <Sparkles className='text-pink-400' size={24} />
                                    </div>
                                    
                                    {/* Tag Info */}
                                    <div>
                                        <div className='text-gray-300 text-sm'>Tag #{index + 1}</div>
                                        <h3 className='text-lg font-bold text-white'>
                                            {tag.name}
                                        </h3>
                                    </div>
                                </div>

                                {/* Delete Button */}
                                <button 
                                    onClick={() => deleteTag(tag._id)} 
                                    className='btn-red py-2 px-3 flex items-center gap-2 ml-2'
                                >
                                    <Trash2 size={16} />
                                    <span className='hidden sm:inline'>Delete</span>
                                </button>
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* Stats Footer */}
            {!loading && tags.length > 0 && (
                <div className='mt-8 p-6 card-glass text-center'>
                    <p className='text-gray-400'>Total Tags</p>
                    <p className='text-gradient text-4xl font-bold'>{tags.length}</p>
                </div>
            )}
        </div>
    )
}

export default Tags