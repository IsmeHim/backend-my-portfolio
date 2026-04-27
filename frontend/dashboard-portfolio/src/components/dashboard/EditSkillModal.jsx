import React, { useEffect, useState } from 'react'
import { api } from '../lib/api';
import { notify } from '../lib/notify';
import MultiSelectTags from './MultiSelectCats';

const EditSkillModal = ({ setEditOpen, editSkill, fetchSkills }) => {

    const [skillName, setSkillName] = useState('');
    const [skillIcon, setSkillIcon] = useState('');
    const [skillHref, setSkillHref] = useState('');
    const [skillCategories, setSkillCategories] = useState([]);

    const data = editSkill;

    useEffect(() => {
        if (data) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setSkillName(data.name || '');
            setSkillIcon(data.icon || '');
            setSkillHref(data.href || '');
            setSkillCategories(data.categories || []);
        }
    }, [data]);

    const updateSkill = async (e) => {
        e.preventDefault();
        try {
            const res = await api.patch('/skills/' + data._id, {
                name: skillName,
                icon: skillIcon,
                href: skillHref,
                categories: skillCategories
            })

            notify.ok(res.data.message);
            fetchSkills();
            setEditOpen(false);
        } catch (error) {
            if (error.response){
                notify.err(error.response.data.message);
                return;
            }
        }
    }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setEditOpen(false)}
        >
      <div className="bg-white p-6 rounded shadow-lg w-80 relative"
           onClick={(e) => e.stopPropagation()}>
        <h2 className="text-xl font-semibold mb-4">Edit Skill</h2>
        <form onSubmit={updateSkill}>
          <input type="text" value={skillName} onChange={(e) => setSkillName(e.target.value)} placeholder="Skill Name" className="w-full mb-4 px-3 py-2 border rounded"/>
          <input type="text" value={skillIcon} onChange={(e) => setSkillName(e.target.value)} placeholder="Skill Icon URL" className="w-full mb-4 px-3 py-2 border rounded"/>
          <input type="text" value={skillHref} onChange={(e) => setSkillName(e.target.value)} placeholder="Skill URL" className="w-full mb-4 px-3 py-2 border rounded"/>
          
          <h3 className="mb-2">Categories</h3>
          <MultiSelectTags selected={skillCategories} setSelected={setSkillCategories} />
          
          <div className='flex gap-4'>
            <button type='submit' className="btn-blue">Save</button>
            <button type='button' onClick={() => {setEditOpen(false)} } className="btn-red">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditSkillModal