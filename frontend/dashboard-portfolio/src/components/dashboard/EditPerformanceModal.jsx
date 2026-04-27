import { X, Trash } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { api } from '../lib/api';
import { notify } from '../lib/notify';
import MultiSelectTags from './MultiSelectTags';

const EditPerformanceModal = ({ setEditOpen, editPerformance, fetchPerformances }) => {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [demoURL, setDemoURL] = useState("");
    const [githubURL, setGithubURL] = useState("");
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [tags, setTags] = useState([]);

    const data = editPerformance;

    useEffect(() => {
        if (data) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setTitle(data.title || "");
            setDescription(data.description || "");
            setDemoURL(data.demoUrl || "");
            setGithubURL(data.githubUrl || "");
            setTags(data.tags || []);
            setPreview(data.imageUrl || null);
        }
    }, [data]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('description', description);
            formData.append('demoUrl', demoURL);
            formData.append('githubUrl', githubURL);
            formData.append('tags', JSON.stringify(tags));
            if (file) {
                formData.append('image', file);
            }
            const res = await api.patch('/performances/' + data._id, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            notify.ok(res.data.message);
            fetchPerformances();
            setEditOpen(false);
        } catch (error) {
            if (error.response){
                notify.err(error.response.data.message);
                return;
            }
        }
    }

    function handleFileChange(e) {
        const f = e.target.files[0];
        if (!f) return;
        setFile(f);
        // preview image
        if (f.type.startsWith('image/')) {
        setPreview(URL.createObjectURL(f));
        } else {
        setPreview(null);
        }
    }
    function clearImage() {
        setFile(null);
        setPreview(null);
    }
    

  return (
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50' onClick={() => setEditOpen(false)}>
        <div className='bg-white p-6 rounded shadow-lg w-80 md:w-100 relative' onClick={(e) => e.stopPropagation()}>
            <div className='flex items-center justify-between mb-4'>
                <h2 className="text-xl font-semibold">
                    Add your new Project.
                </h2>
                <X size={24} onClick={()=> setEditOpen(false)} />
            </div>

            <form onSubmit={handleUpdate}>
                <input 
                    type="text" 
                    placeholder='Title'
                    className='w-full mb-4 px-3 py-2 border border-gray-300 rounded'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <input 
                    type="text" 
                    placeholder='Description'
                    className='w-full mb-4 px-3 py-2 border border-gray-300 rounded'
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <input type="file" accept="image/*" onChange={handleFileChange} className='w-60 border border-red-400 rounded py-2 px-2 bg-red-300 hover:bg-red-200' />
                <br />
                {
                    preview && ( 
                        <div className='relative inline-block mt-2'>
                            <img src={preview} alt="preview" style={{ maxWidth: 200, marginTop: 10 }} />
                            <Trash onClick={()=> clearImage()} size={24} className='text-red-500' />
                        </div>
                    )
                }
                <br />
                 
                <h3 className="mb-2">Tags</h3>
                    <MultiSelectTags selected={tags} setSelected={setTags} />
                <p>Selected: {tags.join(', ')}</p>

                <input 
                    type="text" 
                    placeholder='Demo URL'
                    className='w-full mb-4 px-3 py-2 border border-gray-300 rounded'
                    value={demoURL}
                    onChange={(e) => setDemoURL(e.target.value)}
                />
                <input 
                    type="text" 
                    placeholder='Github URL'
                    className='w-full mb-4 px-3 py-2 border border-gray-300 rounded'
                    value={githubURL}
                    onChange={(e) => setGithubURL(e.target.value)}
                />

                 {/* ปุ่ม */}
                <div className='flex items-center gap-4'>
                    <button className='btn-blue'
                        type='submit'
                    >
                        Update
                    </button>
                    <button
                        type='button'
                        onClick={() => setEditOpen(false)}
                        className="btn-red"
                        >
                        Cancel
                    </button>
                </div>
                
            </form>
        </div>
    </div>
    
  )
}

export default EditPerformanceModal