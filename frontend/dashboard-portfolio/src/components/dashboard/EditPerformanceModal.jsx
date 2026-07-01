import { X, Trash2, Upload, Plus } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { api } from '../lib/api';
import { notify } from '../lib/notify';
import MultiSelectTags from './MultiSelectTags';

const EditPerformanceModal = ({ setEditOpen, editPerformance, fetchPerformances }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [demoURL, setDemoURL] = useState("");
    const [githubURL, setGithubURL] = useState("");
    const [tags, setTags] = useState([]);

    // รูปที่มีอยู่เดิม (จาก server)
    const [existingUrls, setExistingUrls] = useState([]);
    // รูปใหม่ที่เพิ่ง upload
    const [newFiles, setNewFiles] = useState([]);
    const [newPreviews, setNewPreviews] = useState([]);

    const data = editPerformance;

    useEffect(() => {
        if (data) {
            setTitle(data.title || "");
            setDescription(data.description || "");
            setDemoURL(data.demoUrl || "");
            setGithubURL(data.githubUrl || "");
            setTags(data.tags || []);

            // รองรับ imageUrls (array) หรือ imageUrl เดิม (string)
            if (data.imageUrls && data.imageUrls.length > 0) {
                setExistingUrls(data.imageUrls);
            } else if (data.imageUrl) {
                setExistingUrls([data.imageUrl]);
            } else {
                setExistingUrls([]);
            }
        }
    }, [data]);

    // ลบรูปเก่าออกจาก list (จะส่ง keepUrls ไปบอก backend)
    function removeExistingImage(idx) {
        setExistingUrls(prev => prev.filter((_, i) => i !== idx));
    }

    // เพิ่มรูปใหม่
    function handleFileChange(e) {
        const selected = Array.from(e.target.files);
        if (!selected.length) return;

        const totalCount = existingUrls.length + newFiles.length + selected.length;
        if (totalCount > 10) {
            notify.err('รูปทั้งหมดต้องไม่เกิน 10 รูป');
            return;
        }

        setNewFiles(prev => [...prev, ...selected]);
        setNewPreviews(prev => [
            ...prev,
            ...selected.map(f => f.type.startsWith('image/') ? URL.createObjectURL(f) : null)
        ]);
        e.target.value = "";
    }

    // ลบรูปใหม่ที่ยังไม่ส่ง
    function removeNewImage(idx) {
        setNewFiles(prev => prev.filter((_, i) => i !== idx));
        setNewPreviews(prev => prev.filter((_, i) => i !== idx));
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('description', description);
            formData.append('demoUrl', demoURL);
            formData.append('githubUrl', githubURL);
            formData.append('tags', JSON.stringify(tags));
            // บอก backend ว่ารูปเก่าไหนให้เก็บไว้
            formData.append('keepUrls', JSON.stringify(existingUrls));
            // รูปใหม่
            newFiles.forEach(f => formData.append('images', f));

            const res = await api.patch('/performances/' + data._id, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            notify.ok(res.data.message);
            fetchPerformances();
            setEditOpen(false);
        } catch (error) {
            if (error.response) {
                notify.err(error.response.data.message);
                return;
            }
        }
    }

    const totalImages = existingUrls.length + newFiles.length;

    return (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4' onClick={() => setEditOpen(false)}>
            <div className='card-glass w-full max-w-2xl p-8 relative max-h-[90vh] overflow-y-auto slide-in-up' onClick={(e) => e.stopPropagation()}>
                
                {/* Close Button */}
                <button
                    onClick={() => setEditOpen(false)}
                    className='sticky top-4 right-4 btn-icon hover:bg-red-600/30 absolute'
                >
                    <X size={20} />
                </button>

                {/* Header */}
                <div className='mb-6 pr-12'>
                    <h2 className="heading-large !mb-2">Edit Project</h2>
                    <p className='text-gray-400'>Update your project information</p>
                </div>

                {/* Form */}
                <form onSubmit={handleUpdate} className='space-y-5'>
                    
                    {/* Title */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Project Title
                        </label>
                        <input 
                            type="text" 
                            placeholder='Title'
                            className='input-modern'
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Description
                        </label>
                        <textarea 
                            placeholder='Description'
                            className='input-modern resize-none h-24'
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    {/* Image Section */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Project Images
                            <span className='text-gray-500 text-xs ml-2'>({totalImages}/10 รูป)</span>
                        </label>

                        {/* รูปเก่า */}
                        {existingUrls.length > 0 && (
                            <div className='mb-3'>
                                <p className='text-xs text-gray-500 mb-2'>รูปปัจจุบัน</p>
                                <div className='grid grid-cols-3 gap-3'>
                                    {existingUrls.map((url, idx) => (
                                        <div key={`existing-${idx}`} className='relative rounded-lg overflow-hidden border border-blue-400/30 aspect-video bg-black/20'>
                                            <img src={url} alt={`img-${idx}`} className='w-full h-full object-cover' />
                                            {idx === 0 && (
                                                <span className='absolute top-1 left-1 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full'>Cover</span>
                                            )}
                                            <button
                                                type='button'
                                                onClick={() => removeExistingImage(idx)}
                                                className='absolute top-1 right-1 bg-red-600/80 hover:bg-red-600 text-white rounded-full p-1 transition-colors'
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* รูปใหม่ที่เพิ่ม */}
                        {newPreviews.length > 0 && (
                            <div className='mb-3'>
                                <p className='text-xs text-gray-500 mb-2'>รูปใหม่ที่จะเพิ่ม</p>
                                <div className='grid grid-cols-3 gap-3'>
                                    {newPreviews.map((src, idx) => (
                                        <div key={`new-${idx}`} className='relative rounded-lg overflow-hidden border border-purple-400/30 aspect-video bg-black/20'>
                                            {src ? (
                                                <img src={src} alt={`new-${idx}`} className='w-full h-full object-cover' />
                                            ) : (
                                                <div className='w-full h-full flex items-center justify-center text-gray-400 text-xs'>No preview</div>
                                            )}
                                            <span className='absolute top-1 left-1 bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full'>New</span>
                                            <button
                                                type='button'
                                                onClick={() => removeNewImage(idx)}
                                                className='absolute top-1 right-1 bg-red-600/80 hover:bg-red-600 text-white rounded-full p-1 transition-colors'
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Upload Zone */}
                        {totalImages < 10 && (
                            <div className='border-2 border-dashed border-purple-400/50 rounded-lg p-5 text-center hover:border-purple-400 transition-colors cursor-pointer relative'>
                                <input 
                                    type="file" 
                                    accept="image/*"
                                    multiple
                                    onChange={handleFileChange}
                                    className='absolute inset-0 opacity-0 cursor-pointer'
                                />
                                <div className='flex flex-col items-center gap-2 text-gray-400'>
                                    <div className='flex items-center gap-2'>
                                        <Upload size={24} />
                                        <Plus size={14} />
                                    </div>
                                    <p className='text-sm font-medium'>Click to add more images</p>
                                    <p className='text-xs'>PNG, JPG, GIF up to 5MB each</p>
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
                            Update Project
                        </button>
                        <button
                            type='button'
                            onClick={() => setEditOpen(false)}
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

export default EditPerformanceModal