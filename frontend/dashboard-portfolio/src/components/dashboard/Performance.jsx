import React, { useEffect, useState } from 'react'
import AddPerformanceModal from './AddPerformanceModal';
import { notify } from '../lib/notify';
import { api } from '../lib/api';
import EditPerformanceModal from './EditPerformanceModal';
import { Plus, Trash2, Edit3, ExternalLink, Image as ImageIcon } from 'lucide-react';

const Performance = () => {
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [performances, setPerformances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editPerformance, setEditPerformance] = useState(null);

  const fetchPerformances = async () => {
    try {
      const res = await api.get('/performances');
      setPerformances(res.data.performances);
    } catch (error) {
      if (error.response){
        notify.err(error.response.data.message);
        return;
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPerformances();
  }, []);

  const deletePerformance = async (id) => {
    if(!confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await api.delete('/performances/' + id);
      fetchPerformances();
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
          <h1 className="heading-tech text-4xl">
            Projects Gallery
          </h1>
          <button 
            className='btn-pink flex items-center gap-2' 
            onClick={() => setOpen(true)}
          >
            <Plus size={20} />
            Add New Project
          </button>
        </div>
        <p className='text-gray-400'>Showcase your best work and achievements</p>
      </div>

      {open && <AddPerformanceModal fetchPerformances={fetchPerformances} setOpen={setOpen} />}
      {editOpen && <EditPerformanceModal setEditOpen={setEditOpen} editPerformance={editPerformance} fetchPerformances={fetchPerformances} />}

      {/* Loading State */}
      {loading && (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {[...Array(6)].map((_, i) => (
            <div key={i} className='card-glass h-96 animate-pulse'></div>
          ))}
        </div>
      )}

      {/* Projects Grid */}
      {!loading && (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {performances.length === 0 ? (
            <div className='col-span-full text-center py-12 card-glass'>
              <ImageIcon className='w-12 h-12 mx-auto text-gray-400 mb-4' />
              <p className='text-gray-400'>No projects yet. Create your first one!</p>
            </div>
          ) : (
            performances.map((project) => (
              <div 
                key={project._id} 
                className='card-glass card-hover overflow-hidden group'
              >
                {/* Image */}
                <div className='relative h-40 bg-gradient-to-br from-purple-600/20 to-blue-600/20 overflow-hidden'>
                  {project.imageUrl ? (
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
                    />
                  ) : (
                    <div className='w-full h-full flex items-center justify-center'>
                      <ImageIcon className='text-gray-600' size={40} />
                    </div>
                  )}
                  <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                </div>

                {/* Content */}
                <div className='p-6'>
                  {/* Title */}
                  <h3 className='text-lg font-bold text-white mb-2 line-clamp-2'>
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className='text-sm text-gray-400 mb-3 line-clamp-2'>
                    {project.description}
                  </p>

                  {/* Tags */}
                  {project.tags && project.tags.length > 0 && (
                    <div className='flex flex-wrap gap-2 mb-4'>
                      {project.tags.slice(0, 3).map((tag, idx) => (
                        <span 
                          key={idx}
                          className='px-2 py-1 text-xs bg-gradient-to-r from-purple-600/50 to-pink-600/50 text-purple-100 rounded-full border border-purple-400/30'
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className='px-2 py-1 text-xs text-gray-400'>
                          +{project.tags.length - 3} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Links */}
                  <div className='flex gap-2 mb-4'>
                    {project.demoUrl && (
                      <a 
                        href={project.demoUrl} 
                        target='_blank' 
                        rel='noreferrer'
                        className='flex-1 flex items-center justify-center gap-2 text-xs bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 px-3 py-1 rounded transition-colors'
                      >
                        <ExternalLink size={14} />
                        Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target='_blank' 
                        rel='noreferrer'
                        className='flex-1 flex items-center justify-center gap-2 text-xs bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 px-3 py-1 rounded transition-colors'
                      >
                        <ExternalLink size={14} />
                        Code
                      </a>
                    )}
                  </div>

                  {/* Actions */}
                  <div className='flex gap-2 pt-4 border-t border-white/10'>
                    <button 
                      className='flex-1 btn-edit flex items-center justify-center gap-2'
                      onClick={() => {
                        setEditPerformance(project);
                        setEditOpen(true);
                      }}
                    >
                      <Edit3 size={16} />
                      Edit
                    </button>
                    <button 
                      className='flex-1 btn-red flex items-center justify-center gap-2'
                      onClick={() => deletePerformance(project._id)}
                    >
                      <Trash2 size={16} />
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
  )
}

export default Performance