import Hero from '../components/Hero';
import Homecards from '../components/Homecards';
import Joblistings from '../components/Joblistings';
import ViewAllJobs from '../components/Viewalljobs';

const Homepage = () => {
  return (
    <>
    <Hero />
    <Homecards />
    <Joblistings isHome= {true}/>
    <ViewAllJobs />
    </>
  );
};

export default Homepage;