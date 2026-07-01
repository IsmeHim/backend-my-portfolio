import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { notify } from "../lib/notify";
import AddSkillModal from "./AddSkillModal";
import EditSkillModal from "./EditSkillModal";
import { Plus, Trash2, Edit3, Zap } from "lucide-react";

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editSkill, setEditSkill] = useState(null);

  const fetchSkills = async () => {
    try {
      const res = await api.get("/skills");
      setSkills(res.data.skills);
    } catch (error) {
      console.error("Error fetching skills:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const deleteSkill = async (id) => {
    if (!confirm("Are you sure you want to delete this skill?")) return;
    try {
      const res = await api.delete("/skills/" + id);
      fetchSkills();
      notify.ok(res.data.message);
    } catch (error) {
      if (error.response) {
        notify.err(error.response.data.message);
        return;
      }
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-8 slide-in-down">
        <div className="flex items-center justify-between mb-2">
          <h1 className="heading-tech text-4xl">
            Technical Skills
          </h1>
          <button 
            className="btn-pink flex items-center gap-2" 
            onClick={() => setOpen(true)}
          >
            <Plus size={20} />
            Add New Skill
          </button>
        </div>
        <p className="text-gray-400">Showcase your expertise and technical knowledge</p>
      </div>

      {open && <AddSkillModal setOpen={setOpen} fetchSkills={fetchSkills} />}
      {editOpen && (
        <EditSkillModal
          setEditOpen={setEditOpen}
          editSkill={editSkill}
          fetchSkills={fetchSkills}
        />
      )}

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="card-glass h-40 animate-pulse"></div>
          ))}
        </div>
      )}

      {/* Skills Grid */}
      {!loading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.length === 0 ? (
            <div className="col-span-full text-center py-12 card-glass">
              <Zap className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-400">No skills yet. Add your first skill!</p>
            </div>
          ) : (
            skills.map((skill) => (
              <div
                key={skill._id}
                className="card-glass card-hover p-4 group relative"
              >
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-blue-600/0 group-hover:from-purple-600/10 group-hover:to-blue-600/10 rounded-xl transition-colors duration-300"></div>

                <div className="relative">
                  {/* Icon */}
                  <div className="mb-3 flex justify-center">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-600/20 to-blue-600/20 flex items-center justify-center p-2 group-hover:scale-110 transition-transform duration-300">
                      {skill.icon ? (
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <Zap className="text-purple-400" size={28} />
                      )}
                    </div>
                  </div>

                  {/* Name */}
                  <h3 className="font-bold text-white text-center text-sm mb-2 truncate">
                    {skill.name}
                  </h3>

                  {/* Categories */}
                  {skill.categories && skill.categories.length > 0 && (
                    <div className="flex flex-wrap gap-1 justify-center mb-3">
                      {skill.categories.map((cat, idx) => (
                        <span
                          key={idx}
                          className="inline-block bg-gradient-to-r from-purple-600/50 to-pink-600/50 text-purple-100 text-xs px-2 py-1 rounded-full border border-purple-400/30"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Link */}
                  {skill.href && (
                    <a
                      href={skill.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center text-xs text-blue-300 hover:text-blue-100 truncate mb-3 transition-colors"
                    >
                      View Docs
                    </a>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-3 border-t border-white/10">
                    <button
                      onClick={() => {
                        setEditSkill(skill);
                        setEditOpen(true);
                      }}
                      className="flex-1 btn-edit flex items-center justify-center gap-1 text-sm py-2"
                    >
                      <Edit3 size={14} />
                      Edit
                    </button>
                    <button
                      onClick={() => deleteSkill(skill._id)}
                      className="flex-1 btn-red flex items-center justify-center gap-1 text-sm py-2"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Skills;
