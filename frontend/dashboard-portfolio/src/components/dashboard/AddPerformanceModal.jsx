import { Trash2, X, Upload, Plus } from 'lucide-react'
import React, { useState } from 'react'
import { api } from '../lib/api';
import { notify } from '../lib/notify';
import MultiSelectTags from './MultiSelectTags';

const AddPerformanceModal = ({ setOpen, fetchPerformances }) => {
    const [files, setFiles] = useState([]);         // File objects
    const [previews, setPreviews] = useState([]);   // preview URLs
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [demoURL, setDemoURL] = useState("");
    const [githubURL, setGithubURL] = useState("");
    const [tags, setTags] = useState([]);

    function handleFileChange(e) {
        const selected = Array.from(e.target.files);
        if (!selected.length) return;

        const newFiles = [...files, ...selected];
        const newPreviews = [
            ...previews,
            ...selected.map(f => f.type.startsWith('image/') ? URL.createObjectURL(f) : null)
        ];
        setFiles(newFiles);
        setPreviews(newPreviews);
        // reset input เพื่อให้เลือกไฟล์เดิมซ้ำได้
        e.target.value = "";
    }

    function removeImage(index) {
        const newFiles = files.filter((_, i) => i !== index);
        const newPreviews = previews.filter((_, i) => i !== index);
        setFiles(newFiles);
        setPreviews(newPreviews);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const form = new FormData();
        form.append('title', title);
        form.append('description', description);
        form.append('demoUrl', demoURL);
        form.append('githubUrl', githubURL);
        form.append('tags', JSON.stringify(tags));

        files.forEach(f => form.append('images', f));

        try {
            const res = await api.post('/performances', form, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            fetchPerformances();
            notify.ok(res.data.message);
            setOpen(false);
        } catch (error) {
            notify.err(error.response?.data?.message || 'Error creating project');
        }
    }

    return (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4' onClick={() => setOpen(false)}>
            <div className='card-glass w-full max-w-2xl p-8 relative max-h-[90vh] overflow-y-auto slide-in-up' onClick={(e) => e.stopPropagation()}>
                
                {/* Close Button */}
                <button
                    onClick={() => setOpen(false)}
                    className='sticky top-4 right-4 btn-icon hover:bg-red-600/30 absolute'
                >
                    <X size={20} />
                </button>

                {/* Header */}
                <div className='mb-6 pr-12'>
                    <h2 className="heading-large !mb-2">Create New Project</h2>
                    <p className='text-gray-400'>Showcase your best work and achievements</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className='space-y-5'>
                    
                    {/* Title */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Project Title <span className='text-red-400'>*</span>
                        </label>
                        <input 
                            type="text" 
                            placeholder='e.g., E-Commerce Platform'
                            className='input-modern'
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Description <span className='text-red-400'>*</span>
                        </label>
                        <textarea 
                            placeholder='Describe your project...'
                            className='input-modern resize-none h-24'
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                    </div>

                    {/* Image Upload — Multiple */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Project Images <span className='text-red-400'>*</span>
                            <span className='text-gray-500 text-xs ml-2'>(อัปโหลดได้หลายรูป, สูงสุด 10 รูป)</span>
                        </label>

                        {/* Preview Grid */}
                        {previews.length > 0 && (
                            <div className='grid grid-cols-3 gap-3 mb-3'>
                                {previews.map((src, idx) => (
                                    <div key={idx} className='relative rounded-lg overflow-hidden border border-purple-400/30 aspect-video bg-black/20'>
                                        {src ? (
                                            <img src={src} alt={`preview-${idx}`} className='w-full h-full object-cover' />
                                        ) : (
                                            <div className='w-full h-full flex items-center justify-center text-gray-400 text-xs'>No preview</div>
                                        )}
                                        {/* Badge ลำดับรูป */}
                                        {idx === 0 && (
                                            <span className='absolute top-1 left-1 bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full'>Cover</span>
                                        )}
                                        <button
                                            type='button'
                                            onClick={() => removeImage(idx)}
                                            className='absolute top-1 right-1 bg-red-600/80 hover:bg-red-600 text-white rounded-full p-1 transition-colors'
                                        >
                                            <X size={12} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Upload Zone */}
                        {previews.length < 10 && (
                            <div className='border-2 border-dashed border-purple-400/50 rounded-lg p-6 text-center hover:border-purple-400 transition-colors cursor-pointer relative'>
                                <input 
                                    type="file" 
                                    accept="image/*"
                                    multiple
                                    onChange={handleFileChange} 
                                    className='absolute inset-0 opacity-0 cursor-pointer'
                                    required={previews.length === 0}
                                />
                                <div className='flex flex-col items-center gap-2 text-gray-400'>
                                    <div className='flex items-center gap-2'>
                                        <Upload size={28} />
                                        <Plus size={16} />
                                    </div>
                                    <p className='font-medium'>Click to add images</p>
                                    <p className='text-xs'>PNG, JPG, GIF up to 5MB each · {previews.length}/10 รูป</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Tags */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Tags
                        </label>
                        <MultiSelectTags selected={tags} setSelected={setTags} />
                        {tags.length > 0 && (
                            <div className='mt-2 flex flex-wrap gap-2'>
                                {tags.map((tag, idx) => (
                                    <span 
                                        key={idx}
                                        className='px-3 py-1 text-sm bg-gradient-to-r from-purple-600/50 to-pink-600/50 text-purple-100 rounded-full border border-purple-400/30'
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Demo URL */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Demo URL
                        </label>
                        <input 
                            type="text" 
                            placeholder='https://demo.example.com'
                            className='input-modern'
                            value={demoURL}
                            onChange={(e) => setDemoURL(e.target.value)}
                        />
                    </div>

                    {/* GitHub URL */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            GitHub Repository
                        </label>
                        <input 
                            type="text" 
                            placeholder='https://github.com/username/repo'
                            className='input-modern'
                            value={githubURL}
                            onChange={(e) => setGithubURL(e.target.value)}
                        />
                    </div>

                    {/* Buttons */}
                    <div className='flex gap-3 pt-6 border-t border-white/10'>
                        <button 
                            className='flex-1 btn-blue'
                            type='submit'
                        >
                            Create Project
                        </button>
                        <button
                            type='button'
                            onClick={() => setOpen(false)}
                            className="flex-1 btn-secondary"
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