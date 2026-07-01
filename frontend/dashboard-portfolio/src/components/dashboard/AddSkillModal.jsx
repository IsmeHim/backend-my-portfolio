import React, { useState } from 'react'
import { api } from '../lib/api';
import { notify } from '../lib/notify';
import MultiSelectCats from './MultiSelectCats';
import { X } from 'lucide-react';

const AddSkillModal = ({ setOpen, fetchSkills }) => {
    const [skillName, setSkillName] = useState("");
    const [skillIcon, setSkillIcon] = useState("");
    const [skillHref, setSkillHref] = useState("");
    const [skillCategories, setSkillCategories] = useState(["Frontend"]);

    const createSkill = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('skills', {
                name: skillName,
                icon: skillIcon,
                href: skillHref,
                categories: skillCategories
            })

            fetchSkills();
            notify.ok(res.data.message);
            setOpen(false);

            setSkillName("");
            setSkillIcon("");
            setSkillHref("");
            setSkillCategories(["Frontend"]);

        } catch (error) {
            if (error.response){
                notify.err(error.response.data.message);
                return;
            }
        }
    }

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setOpen(false)} 
        >
            <div className="card-glass w-full max-w-md p-8 relative slide-in-up"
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
                    <h2 className="heading-large !mb-2">Add New Skill</h2>
                    <p className='text-gray-400'>Showcase your technical expertise</p>
                </div>

                {/* Form */}
                <form onSubmit={createSkill} className='space-y-4'>
                    {/* Skill Name */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Skill Name <span className='text-red-400'>*</span>
                        </label>
                        <input
                            type="text"
                            value={skillName}
                            onChange={(e) => setSkillName(e.target.value)}
                            placeholder="e.g., React, Python, Figma"
                            required
                            className="input-modern"
                        />
                    </div>

                    {/* Icon URL */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Icon URL <span className='text-red-400'>*</span>
                        </label>
                        <input
                            type="text"
                            value={skillIcon}
                            onChange={(e) => setSkillIcon(e.target.value)}
                            placeholder="https://example.com/icon.svg"
                            required
                            className="input-modern"
                        />
                    </div>

                    {/* Skill URL */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Official Website
                        </label>
                        <input
                            type="text"
                            value={skillHref}
                            onChange={(e) => setSkillHref(e.target.value)}
                            placeholder="https://example.com"
                            className="input-modern"
                        />
                    </div>

                    {/* Categories */}
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Categories <span className='text-red-400'>*</span>
                        </label>
                        <MultiSelectCats selected={skillCategories} setSelected={setSkillCategories} />
                        <div className='mt-2 flex flex-wrap gap-2'>
                            {skillCategories.map((cat, idx) => (
                                <span 
                                    key={idx}
                                    className='px-3 py-1 text-sm bg-gradient-to-r from-purple-600/50 to-pink-600/50 text-purple-100 rounded-full border border-purple-400/30'
                                >
                                    {cat}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className='flex gap-3 pt-6 border-t border-white/10'>
                        <button 
                            className='flex-1 btn-blue'
                            type='submit'
                        >
                            Create Skill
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

export default AddSkillModal