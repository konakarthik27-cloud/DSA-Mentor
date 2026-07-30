import { useEffect, useState } from "react";
import axios from "axios";

import GoalCard from "../components/GoalCard";
import { getGoal } from "../api/goalApi";
import GoalForm from "../components/GoalForm";
import ProfileCard from "../components/ProfileCard";
import WeakTopics from "../components/WeakTopics";
import RecommendedProblems from "../components/RecommendedProblems";
import ProgressCard from "../components/ProgressCard";

import "../styles/dashboard.css";


function Dashboard() {

  const [profile, setProfile] = useState(null);
  const [goal, setGoal] = useState(null);
  const [loading, setLoading] = useState(true);

  const handle = localStorage.getItem("cfHandle");


  useEffect(() => {

    async function analyze() {

      try {

        const response = await axios.post(
          "http://localhost:5000/analyze",
          {
            handle: handle
          }
        );


        setProfile(response.data);


        const goalData = await getGoal();

        setGoal(goalData.goal);


      } catch (error) {

        console.log(error);

        alert("Could not analyze profile");

      }
      finally {

        setLoading(false);

      }

    }


    if(handle) {

      analyze();

    }


  }, [handle]);



  if(loading) {

    return (

      <h2 style={{textAlign:"center"}}>

        Analyzing your profile...

      </h2>

    );

  }



  return (

    <div className="dashboard">


      <h1>
        Welcome {profile.handle} 👋
      </h1>



      <div className="dashboard-grid">



        {/* Profile */}

        <div className="full-width">

          <ProfileCard profile={profile}/>

        </div>




        {/* Goal + Set Goal */}

        <GoalCard goal={goal} />


        <GoalForm />





        {/* Progress */}

        <div className="full-width">

          <ProgressCard

            goal={goal}

            profile={profile}

          />

        </div>





        {/* Weak Topics */}

        <div className="full-width">

          <WeakTopics profile={profile}/>

        </div>





        {/* Recommendations */}

        <div className="full-width">

          <RecommendedProblems profile={profile}/>

        </div>



      </div>


    </div>

  );

}


export default Dashboard;