import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { notify } from "../lib/notify";
import AddSkillModal from "./AddSkillModal";
import EditSkillModal from "./EditSkillModal";

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  //open modal function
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

  //delete skill function
  const deleteSkill = async (id) => {
    if (!confirm("Are you sure you want to delete this skill?")) return;
    try {
      const res = await api.delete("/skills/" + id);
      fetchSkills();
      notify.ok(res.data.message);
      console.log("Skill deleted successfully:", res.data);
    } catch (error) {
      if (error.response) {
        notify.err(error.response.data.message);
        return;
      }
      console.error("Error deleting skill:", error);
    }
  };

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
          Skills
        </h1>
        <button className="btn-pink" onClick={() => setOpen(true)}>
          Add New Skill
        </button>
      </div>

      {open && <AddSkillModal setOpen={setOpen} fetchSkills={fetchSkills} />}
      {editOpen && (
        <EditSkillModal
          setEditOpen={setEditOpen}
          editSkill={editSkill}
          fetchSkills={fetchSkills}
        />
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                ID
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Name
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Icon
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Href
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Categories
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {loading && (
                <tr>
                  <td colSpan="8" className="for-td text-center">
                    Loading...
                  </td>
                </tr>
              )}
            {skills.map((skill, index) => (
              <tr
                key={skill._id}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <td className="px-4 py-2 text-gray-700 dark:text-gray-200">
                  {index + 1}
                </td>
                <td className="px-4 py-2 text-gray-700 dark:text-gray-200">
                  {skill.name}
                </td>
                <td className="px-4 py-2">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="h-8 w-8 object-contain"
                  />
                </td>
                <td className="px-4 py-2 text-blue-600 hover:underline">
                  <a
                    href={skill.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {skill.href}
                  </a>
                </td>
                <td className="px-4 py-2">
                  {skill.categories.map((cat, idx) => (
                    <span
                      key={idx}
                      className="inline-block bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-100 text-xs px-2 py-1 rounded-full mr-1 mb-1"
                    >
                      {cat}
                    </span>
                  ))}
                </td>
                <td className="px-4 py-2 flex gap-2">
                  <button
                    onClick={() => {
                      setEditSkill(skill);
                      setEditOpen(true);
                    }}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteSkill(skill._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Skills;
