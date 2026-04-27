import React, { useEffect, useState } from 'react'
import AddPerformanceModal from './AddPerformanceModal';
import { notify } from '../lib/notify';
import { api } from '../lib/api';
import EditPerformanceModal from './EditPerformanceModal';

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
        console.log('Performances fetched successfully:', res.data);
      }
      catch (error) {
        if (error.response){
          notify.err(error.response.data.message);
          return;
        }
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    //fetch performances from backend
    
    fetchPerformances();
  }, []);

  const deletePerformance = async (id) => {
    if(!confirm('Are you sure you want to delete this performance?')) return;
    try {
        const res = await api.delete('/performances/' + id);
        fetchPerformances();
        notify.ok(res.data.message);
        console.log('Performance deleted successfully:', res.data);
    } catch (error) {
        if(error.response){
            notify.err(error.response.data.message);
            return;
        }
    }
  }

  return (
    <div className='p-6 bg-gray-50 dark:bg-gray-900 min-h-screen'>
        <div className='flex items-center justify-between'>
            <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
                Performance Dashboard
            </h1>
            <button className='btn-pink' onClick={()=> {setOpen(true)}}>
              Add new performance
            </button>
        </div>

        {
          open && (
            <AddPerformanceModal fetchPerformances={fetchPerformances} setOpen={setOpen} />
          )
        }
        {
          editOpen && (
            <EditPerformanceModal setEditOpen={setEditOpen} editPerformance={editPerformance} fetchPerformances={fetchPerformances} />
          )
        }

        <div className='overflow-x-auto'>
          <table className='w-full table-auto border-collapse border border-gray-300 dark:border-gray-700'>
            <thead className='bg-gray-100 dark:bg-gray-700'>
              <tr>
                <th className='for-th'>Id</th>
                <th className='for-th'>Title</th>
                <th className='for-th'>Description</th>
                <th className='for-th'>Image</th>
                <th className='for-th'>Tags</th>
                <th className='for-th'>Demo Url</th>
                <th className='for-th'>Github Url</th>
                <th className='for-th'>Action</th>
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
              
                {
                  performances.map((performances, index) => (
                    <tr className='border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition'
                      key={index}>
                      <td className='for-td'>{index + 1}</td>
                      <td className='for-td'>{performances.title}</td>
                      <td className='for-td'>
                        {performances.description.length > 20
                          ? performances.description.substring(0, 20) + "..."
                          : performances.description}
                      </td>
                      <td className='for-td'>
                        {performances.imageUrl && (
                          <img
                            src={performances.imageUrl}
                            alt="performance"
                            className="w-16 h-16 object-cover rounded shadow-md"
                          />
                        )}
                      </td>
                      <td className='for-td'>
                        <div className="flex flex-wrap gap-2">
                          {performances.tags?.map((tag, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 text-xs bg-pink-100 text-pink-700 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className='for-td text-blue-600 hover:underline'>
                        <a href={performances.demoUrl} target='_blank'>
                          {performances.demoUrl.length > 30
                            ? performances.demoUrl.slice(0, 30) + "..." 
                            : performances.demoUrl
                          }
                        </a>
                      </td>
                      <td className='for-td text-blue-600 hover:underline'>
                        <a href={performances.githubUrl} target='_blank'>
                          {performances.githubUrl.length > 30
                            ? performances.githubUrl.slice(0, 30) + "..." 
                            : performances.githubUrl
                          }
                        </a>
                      </td>
                      <td className='for-td flex gap-2'>
                        <button className='btn-edit'
                          onClick={() => {
                            setEditPerformance(performances); 
                            setEditOpen(true);
                          }}
                        >
                          Edit
                        </button>
                        <button className="btn-red" onClick={() => deletePerformance(performances._id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                }
                
            </tbody>
          </table>
        </div>
    </div>
  )
}

export default Performance