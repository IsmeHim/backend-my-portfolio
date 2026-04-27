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

    //create skill function
    const createSkill = async (e) => {
        e.preventDefault();
        // Logic to create skill goes here
        try {
            const res = await api.post('skills', {
                name: skillName,
                icon: skillIcon,
                href: skillHref,
                categories: skillCategories
            })

            fetchSkills();
            notify.ok(res.data.message);
            console.log('Skill created successfully:', res.data);
            // Close the modal after successful creation
            setOpen(false);

            //clear form
            setSkillName("");
            setSkillIcon("");
            setSkillHref("");
            setSkillCategories("Frontend");

        } catch (error) {
            if (error.response){
                notify.err(error.response.data.message);
                return;
            }
            console.error('Error creating skill:', error);
        }
    }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    onClick={() => setOpen(false)} >
          <div className="bg-white p-6 rounded shadow-lg w-80 relative"
          onClick={(e) => e.stopPropagation()} >
            
            <div className='flex items-center justify-between mb-4'>
                <h2 className="text-xl font-semibold">
                    Add your new skill.
                </h2>
                <X size={24} onClick={()=> setOpen(false)} />
            </div>

            <form onSubmit={createSkill} >
                <input
                    type="text"
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                    placeholder="Skill Name"
                    className="w-full mb-4 px-3 py-2 border border-gray-300 rounded"
                />
                <input
                    type="text"
                    value={skillIcon}
                    onChange={(e) => setSkillIcon(e.target.value)}
                    placeholder="Skill Icon URL"
                    className="w-full mb-4 px-3 py-2 border border-gray-300 rounded"
                />
                <input
                    type="text"
                    value={skillHref}
                    onChange={(e) => setSkillHref(e.target.value)}
                    placeholder="Skill URL"
                    className="w-full mb-4 px-3 py-2 border border-gray-300 rounded"
                />
                <h3 className="mb-2">Categories</h3>
                    <MultiSelectCats selected={skillCategories} setSelected={setSkillCategories} />
                <p>Selected: {skillCategories.join(', ')}</p>
                

                {/* ปุ่มปิด */}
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

export default AddSkillModal