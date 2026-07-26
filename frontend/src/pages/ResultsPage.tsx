import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import ResultsChart, {
  type ResultItem,
} from "../components/ResultsChart";


export default function ResultsPage() {

  const [results, setResults] =
    useState<ResultItem[]>([]);


  const BACKEND_URL =
    import.meta.env.VITE_BACKEND_URL;



  useEffect(() => {

    const fetchResults = async () => {

      const res = await fetch(
        `${BACKEND_URL}/chain/results`
      );

      const json = await res.json();


      const formatted: ResultItem[] =
        Object.entries(json).map(
          ([name, votes]) => ({
            name,
            votes: Number(votes),
          })
        );


      setResults(formatted);

    };


    fetchResults();

  }, [BACKEND_URL]);




  const totalVotes = useMemo(() => {

    return results.reduce(
      (sum, item) =>
        sum + item.votes,
      0
    );

  }, [results]);




  const winner = useMemo(() => {

    return [...results].sort(
      (a,b)=>
        b.votes - a.votes
    )[0];

  }, [results]);




  const sortedResults = useMemo(() => {

    return [...results].sort(
      (a,b)=>
        b.votes - a.votes
    );

  }, [results]);




  return (

    <div
      className="
        w-full
        space-y-6
        sm:space-y-8
      "
    >



      {/* Header */}

      <div>

        <h1
          className="
            text-2xl
            sm:text-4xl
            font-bold
            tracking-tight
          "
        >
          Voting Results
        </h1>


        <p
          className="
            mt-3
            text-sm
            sm:text-base
            text-slate-500
            leading-6
          "
        >
          Real-time analytics powered by a
          custom blockchain implementation.
        </p>

      </div>





      {/* Stats */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-3
          gap-4
        "
      >

        <StatCard
          title="Total Votes"
          value={totalVotes}
        />


        <StatCard
          title="Leading Language"
          value={winner?.name ?? "-"}
        />


        <StatCard
          title="Candidates"
          value={results.length}
        />

      </div>





      {/* Chart */}

      <div
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          shadow-sm
          p-4
          sm:p-6
          overflow-x-auto
        "
      >

        <ResultsChart
          data={results}
        />

      </div>





      {/* Ranking */}

      <div
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          shadow-sm
          p-4
          sm:p-6
          lg:p-8
        "
      >


        <h2
          className="
            text-xl
            sm:text-2xl
            font-bold
            mb-5
          "
        >
          Language Ranking
        </h2>



        <div
          className="
            space-y-3
          "
        >

          {sortedResults.map(
            (item,index)=>(

            <div
              key={item.name}
              className="
                flex
                justify-between
                items-center
                gap-3
                p-3
                sm:p-4
                rounded-2xl
                bg-slate-50
                hover:bg-slate-100
                transition
              "
            >



              <div
                className="
                  flex
                  items-center
                  gap-3
                  min-w-0
                "
              >


                <span
                  className="
                    w-6
                    sm:w-8
                    text-center
                    text-slate-400
                    font-semibold
                  "
                >
                  {index + 1}
                </span>



                <span
                  className="
                    font-medium
                    text-sm
                    sm:text-base
                    truncate
                  "
                >
                  {item.name}
                </span>


              </div>





              <span
                className="
                  font-bold
                  text-sm
                  sm:text-base
                  whitespace-nowrap
                "
              >
                {item.votes} votes
              </span>



            </div>

          ))}


        </div>


      </div>







      {/* Navigation Buttons */}

      <div
        className="
          flex
          flex-col
          sm:flex-row
          gap-3
          w-full
          sm:max-w-xl
          mx-auto
        "
      >

        <Link
          to="/"
          className="
            w-full
            sm:flex-1
            h-11
            sm:h-12
            flex
            items-center
            justify-center
            rounded-2xl
            bg-blue-600
            text-white
            text-sm
            sm:text-base
            font-semibold
            hover:bg-blue-700
            transition
            shadow-sm
          "
        >
          Back to Voting
        </Link>


        <Link
          to="/blockchain"
          className="
            w-full
            sm:flex-1
            h-11
            sm:h-12
            flex
            items-center
            justify-center
            rounded-2xl
            bg-emerald-600
            text-white
            text-sm
            sm:text-base
            font-semibold
            hover:bg-emerald-700
            transition
            shadow-sm
          "
        >
          Blockchain Explorer
        </Link>

      </div>




    </div>

  );

}





function StatCard({
  title,
  value,
}:{
  title:string;
  value:string|number;
}) {


  return (

    <div
      className="
        bg-white
        rounded-3xl
        border
        border-slate-200
        shadow-sm
        p-5
        sm:p-6
      "
    >

      <p
        className="
          text-sm
          text-slate-500
        "
      >
        {title}
      </p>


      <h2
        className="
          mt-2
          text-2xl
          sm:text-4xl
          font-bold
          truncate
        "
      >
        {value}
      </h2>


    </div>

  );

}