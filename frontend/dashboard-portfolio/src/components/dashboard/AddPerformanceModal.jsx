import { Trash, X } from 'lucide-react'
import React, { useState } from 'react'
import { api } from '../lib/api';
import { notify } from '../lib/notify';
import MultiSelectTags from './MultiSelectTags';

const AddPerformanceModal = ({ setOpen, fetchPerformances }) => {

    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [demoURL, setDemoURL] = useState("");
    const [githubURL, setGithubURL] = useState("");
    const [tags, setTags] = useState([]);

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

    async function handleSubmit(e) {
        e.preventDefault();

        const form = new FormData();
        form.append('title', title);
        form.append('description', description);
        form.append('demoUrl', demoURL);
        form.append('githubUrl', githubURL);
        form.append('tags', JSON.stringify(tags));

        if (file) {
            form.append('image', file);
        }

        try {
            const res = await api.post('/performances', form, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            fetchPerformances();
            notify.ok(res.data.message);
            console.log('Performance created successfully:', res.data);
            setOpen(false);
        } catch (error) {
            console.error(error);
            notify.err(error.response?.data?.message || 'Error creating performance');
        }
    }

  return (
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50' onClick={() => setOpen(false)}>
        <div className='bg-white p-6 rounded shadow-lg w-80 md:w-100 relative' onClick={(e) => e.stopPropagation()}>
            <div className='flex items-center justify-between mb-4'>
                <h2 className="text-xl font-semibold">
                    Add your new Project.
                </h2>
                <X size={24} onClick={()=> setOpen(false)} />
            </div>

            <form onSubmit={handleSubmit}>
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
                        Save
                    </button>
                    <button
                        type='button'
                        onClick={() => setOpen(false)}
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

export default AddPerformanceModal