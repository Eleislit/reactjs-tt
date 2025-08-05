import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider,} from 'react-router-dom';
import Homepage from './pages/Homepage';
import Mainlayout from './layouts/Mainlayout';
import JobsPage from './pages/JobsPage';
import NotFoundPages from './pages/NotFoundPages';
import JobPage, { jobLoader } from './pages/JobPage';
import AddJobPage from './pages/AddJobPage';
import EditJobPage  from './pages/EditJobPage';



const App = () => {
  // Add new job
  const addJob = async (newJob) => {
  const res = await fetch('/api/jobs', {
  method: 'POST',
  headers: {
    'Content-Type': 'applicattion/json'
  },
  body: JSON.stringify(newJob),
});
return;

};

// Delete Job
const deleteJob = async (id) => {
   const res = await fetch(`/api/jobs/${id}`, {
  method: 'DELETE',
});
return;
}

// Update Job
const updatedJob = async (job) => {
  const res = await fetch(`/api/jobs/${job.id}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(job),
});
return;
};

const router = createBrowserRouter(
  createRoutesFromElements(
<Route path='/' element={<Mainlayout />}>
 <Route index element={<Homepage/>} />
 <Route path='/jobs' element={<JobsPage/>} />
  <Route path='/add-job' element={<AddJobPage addJobSubmit={addJob}/> } />
  <Route path='/edit-job/:id' element={<EditJobPage updatedJobSubmit={updatedJob}/>} loader={jobLoader} />
 <Route path='/jobs/:id' element={<JobPage deleteJob={ deleteJob }/>} loader={jobLoader} />
  <Route path='*' element={<NotFoundPages />} />
  </Route>
  )
);
  return <RouterProvider router={router}/>;
  
};

export default App;